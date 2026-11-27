import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react"
import type { PizzaSize } from "@/data/content"

export type CartItem = {
  key: string
  pizzaId: string
  name: string
  image: string
  size: PizzaSize
  unitPrice: number
  quantity: number
}

export type DeliveryDetails = {
  name: string
  phone: string
  address: string
}

type CartContextValue = {
  items: CartItem[]
  itemCount: number
  subtotal: number
  isCartOpen: boolean
  orderConfirmed: boolean
  delivery: DeliveryDetails | null
  setCartOpen: (open: boolean) => void
  addItem: (item: Omit<CartItem, "key" | "quantity"> & { quantity?: number }) => void
  removeItem: (key: string) => void
  updateQuantity: (key: string, quantity: number) => void
  confirmOrder: (details: DeliveryDetails) => void
  resetOrder: () => void
}

const CartContext = createContext<CartContextValue | null>(null)

function makeKey(pizzaId: string, size: PizzaSize) {
  return `${pizzaId}-${size}`
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [isCartOpen, setCartOpen] = useState(false)
  const [orderConfirmed, setOrderConfirmed] = useState(false)
  const [delivery, setDelivery] = useState<DeliveryDetails | null>(null)

  const addItem: CartContextValue["addItem"] = (item) => {
    const key = makeKey(item.pizzaId, item.size)
    const qty = item.quantity ?? 1
    setOrderConfirmed(false)
    setDelivery(null)
    setItems((prev) => {
      const existing = prev.find((p) => p.key === key)
      if (existing) {
        return prev.map((p) =>
          p.key === key ? { ...p, quantity: p.quantity + qty } : p
        )
      }
      return [...prev, { ...item, key, quantity: qty }]
    })
    setCartOpen(true)
  }

  const removeItem = (key: string) => {
    setItems((prev) => prev.filter((p) => p.key !== key))
  }

  const updateQuantity = (key: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(key)
      return
    }
    setItems((prev) =>
      prev.map((p) => (p.key === key ? { ...p, quantity } : p))
    )
  }

  const confirmOrder = (details: DeliveryDetails) => {
    if (items.length === 0) return
    const name = details.name.trim()
    const phone = details.phone.trim()
    const address = details.address.trim()
    if (!name || !phone || !address) return
    setDelivery({ name, phone, address })
    setOrderConfirmed(true)
    setItems([])
  }

  const resetOrder = () => {
    setOrderConfirmed(false)
    setDelivery(null)
    setCartOpen(false)
  }

  const value = useMemo(() => {
    const itemCount = items.reduce((sum, i) => sum + i.quantity, 0)
    const subtotal = items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0)
    return {
      items,
      itemCount,
      subtotal,
      isCartOpen,
      orderConfirmed,
      delivery,
      setCartOpen,
      addItem,
      removeItem,
      updateQuantity,
      confirmOrder,
      resetOrder,
    }
  }, [items, isCartOpen, orderConfirmed, delivery])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error("useCart must be used within CartProvider")
  return ctx
}
