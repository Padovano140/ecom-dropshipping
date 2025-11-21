import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// GET /api/inventory - Récupérer l'inventaire
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const lowStock = searchParams.get('lowStock') === 'true'

    const where: any = {}

    // Filtrer pour afficher uniquement les produits en stock faible
    if (lowStock) {
      where.OR = [
        {
          quantity: {
            lte: prisma.inventory.fields.lowStockThreshold
          }
        }
      ]
    }

    const inventory = await prisma.inventory.findMany({
      where,
      include: {
        product: {
          include: {
            images: { take: 1 },
            category: true
          }
        }
      },
      orderBy: { updatedAt: 'desc' }
    })

    // Calculer les statistiques
    const stats = {
      totalProducts: await prisma.inventory.count(),
      lowStockProducts: await prisma.inventory.count({
        where: {
          quantity: {
            lte: prisma.inventory.fields.lowStockThreshold
          }
        }
      }),
      outOfStock: await prisma.inventory.count({
        where: {
          quantity: 0
        }
      })
    }

    return NextResponse.json({
      inventory,
      stats
    })
  } catch (error) {
    console.error('Error fetching inventory:', error)
    return NextResponse.json(
      { error: 'Failed to fetch inventory' },
      { status: 500 }
    )
  }
}

// PUT /api/inventory - Mettre à jour l'inventaire
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { productId, quantity, lowStockThreshold, warehouseLocation, aisle, shelf } = body

    if (!productId) {
      return NextResponse.json(
        { error: 'Product ID is required' },
        { status: 400 }
      )
    }

    const inventory = await prisma.inventory.upsert({
      where: { productId },
      update: {
        quantity: quantity !== undefined ? quantity : undefined,
        lowStockThreshold: lowStockThreshold !== undefined ? lowStockThreshold : undefined,
        warehouseLocation,
        aisle,
        shelf,
      },
      create: {
        productId,
        quantity: quantity || 0,
        lowStockThreshold: lowStockThreshold || 10,
        warehouseLocation,
        aisle,
        shelf,
      },
      include: {
        product: true
      }
    })

    return NextResponse.json(inventory)
  } catch (error) {
    console.error('Error updating inventory:', error)
    return NextResponse.json(
      { error: 'Failed to update inventory' },
      { status: 500 }
    )
  }
}
