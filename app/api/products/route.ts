import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// GET /api/products - Liste tous les produits
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '20')
    const categoryId = searchParams.get('categoryId')
    const type = searchParams.get('type') // STOCK, DROPSHIPPING, BOTH
    const search = searchParams.get('search')

    const skip = (page - 1) * limit

    const where: any = {
      isActive: true,
    }

    if (categoryId) {
      where.categoryId = categoryId
    }

    if (type) {
      where.type = type
    }

    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
        { sku: { contains: search, mode: 'insensitive' } },
      ]
    }

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        include: {
          category: true,
          images: {
            orderBy: { position: 'asc' }
          },
          inventory: true,
          _count: {
            select: { reviews: true }
          }
        },
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' }
      }),
      prisma.product.count({ where })
    ])

    return NextResponse.json({
      products,
      pagination: {
        total,
        page,
        limit,
        pages: Math.ceil(total / limit)
      }
    })
  } catch (error) {
    console.error('Error fetching products:', error)
    return NextResponse.json(
      { error: 'Failed to fetch products' },
      { status: 500 }
    )
  }
}

// POST /api/products - Créer un nouveau produit (Admin uniquement)
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const {
      name,
      slug,
      description,
      shortDescription,
      price,
      comparePrice,
      costPrice,
      sku,
      barcode,
      type,
      categoryId,
      images,
      inventory,
      metaTitle,
      metaDescription,
      isFeatured,
    } = body

    // Validation basique
    if (!name || !slug || !description || !price || !sku || !categoryId) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Créer le produit avec les relations
    const product = await prisma.product.create({
      data: {
        name,
        slug,
        description,
        shortDescription,
        price,
        comparePrice,
        costPrice,
        sku,
        barcode,
        type: type || 'STOCK',
        categoryId,
        metaTitle,
        metaDescription,
        isFeatured: isFeatured || false,
        images: images ? {
          create: images.map((img: any, index: number) => ({
            url: img.url,
            alt: img.alt,
            position: index
          }))
        } : undefined,
        inventory: type === 'STOCK' && inventory ? {
          create: {
            quantity: inventory.quantity || 0,
            lowStockThreshold: inventory.lowStockThreshold || 10,
            trackInventory: inventory.trackInventory !== false,
            warehouseLocation: inventory.warehouseLocation,
            aisle: inventory.aisle,
            shelf: inventory.shelf,
          }
        } : undefined
      },
      include: {
        category: true,
        images: true,
        inventory: true
      }
    })

    return NextResponse.json(product, { status: 201 })
  } catch (error: any) {
    console.error('Error creating product:', error)

    if (error.code === 'P2002') {
      return NextResponse.json(
        { error: 'Product with this slug or SKU already exists' },
        { status: 409 }
      )
    }

    return NextResponse.json(
      { error: 'Failed to create product' },
      { status: 500 }
    )
  }
}
