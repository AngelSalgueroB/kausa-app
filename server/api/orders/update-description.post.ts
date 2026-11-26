//server/api/orders/update-description.post.ts
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export default defineEventHandler(async (event) => {
  const body = await readBody<{ orderId: number | string; description: string }>(event)

  if (!body?.orderId || !body?.description) {
    throw createError({
      statusCode: 400,
      statusMessage: 'orderId y description son obligatorios'
    })
  }

  const id = typeof body.orderId === 'string' && !isNaN(Number(body.orderId))
    ? Number(body.orderId)
    : body.orderId

  const updatedOrder = await prisma.order.update({
    where: { id: id as any },
    data: { description: body.description }
  })

  return updatedOrder
})