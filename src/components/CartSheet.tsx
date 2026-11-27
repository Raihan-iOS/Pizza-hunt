import { useState } from "react"
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { useCart } from "@/context/CartContext"
import { formatTaka, pizzaSizes } from "@/data/content"
import { cn } from "@/lib/utils"

export function CartSheet() {
  const {
    items,
    itemCount,
    subtotal,
    isCartOpen,
    orderConfirmed,
    delivery,
    setCartOpen,
    updateQuantity,
    removeItem,
    confirmOrder,
    resetOrder,
  } = useCart()

  const [customerName, setCustomerName] = useState("")
  const [customerPhone, setCustomerPhone] = useState("")
  const [customerAddress, setCustomerAddress] = useState("")
  const [touched, setTouched] = useState(false)

  const nameOk = customerName.trim().length > 1
  const phoneDigits = customerPhone.replace(/\D/g, "")
  const phoneOk = phoneDigits.length >= 10
  const addressOk = customerAddress.trim().length > 4
  const canConfirm = nameOk && phoneOk && addressOk

  const sizeLabel = (size: string) =>
    pizzaSizes.find((s) => s.id === size)?.label ?? size

  const handleConfirm = () => {
    setTouched(true)
    if (!canConfirm) return
    confirmOrder({
      name: customerName.trim(),
      phone: customerPhone.trim(),
      address: customerAddress.trim(),
    })
    setCustomerName("")
    setCustomerPhone("")
    setCustomerAddress("")
    setTouched(false)
  }

  return (
    <Sheet
      open={isCartOpen}
      onOpenChange={(open) => {
        setCartOpen(open)
        if (!open && orderConfirmed) resetOrder()
      }}
    >
      <SheetContent
        side="right"
        className="z-[60] flex w-[min(100%,24rem)] flex-col border-white/10 bg-background p-0"
      >
        <SheetHeader className="border-b border-white/10 px-5 py-4">
          <SheetTitle className="font-display tracking-[0.08em] uppercase">
            Your cart
          </SheetTitle>
          <SheetDescription>
            {orderConfirmed
              ? "Order placed successfully"
              : itemCount === 0
                ? "Your cart is empty"
                : `${itemCount} item${itemCount === 1 ? "" : "s"} ready to hunt`}
          </SheetDescription>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {orderConfirmed ? (
            <div className="flex h-full flex-col items-center justify-center gap-4 py-10 text-center">
              <CheckCircle2 className="size-14 text-ember" />
              <div>
                <p className="font-display text-2xl font-semibold tracking-wide uppercase">
                  Order confirmed
                </p>
                <p className="mt-2 text-muted-foreground">
                  Thank you{delivery?.name ? `, ${delivery.name}` : ""}! Your
                  pizza hunt is on the way.
                </p>
                {(delivery?.phone || delivery?.address) && (
                  <div className="mt-3 space-y-1 text-sm text-muted-foreground">
                    {delivery.phone && (
                      <p>
                        Phone{" "}
                        <span className="text-foreground">{delivery.phone}</span>
                      </p>
                    )}
                    {delivery.address && (
                      <p>
                        Delivering to{" "}
                        <span className="text-foreground">
                          {delivery.address}
                        </span>
                      </p>
                    )}
                  </div>
                )}
              </div>
              <Button type="button" className="mt-4" onClick={resetOrder}>
                Keep hunting
              </Button>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-3 py-12 text-center">
              <ShoppingBag className="size-10 text-muted-foreground" />
              <p className="text-muted-foreground">
                Add a pizza from the menu to get started.
              </p>
              <Button
                type="button"
                variant="outline"
                className="border-white/20"
                onClick={() => {
                  setCartOpen(false)
                  document
                    .getElementById("menu")
                    ?.scrollIntoView({ behavior: "smooth" })
                }}
              >
                Browse menu
              </Button>
            </div>
          ) : (
            <div className="space-y-6">
              <ul className="space-y-4">
                {items.map((item) => (
                  <li
                    key={item.key}
                    className="flex gap-3 rounded-xl border border-white/10 bg-card/50 p-3"
                  >
                    <img
                      src={item.image}
                      alt=""
                      className="size-16 rounded-lg object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="truncate font-medium">{item.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {sizeLabel(item.size)} · {formatTaka(item.unitPrice)}
                          </p>
                        </div>
                        <button
                          type="button"
                          aria-label={`Remove ${item.name}`}
                          className="text-muted-foreground transition-colors hover:text-destructive"
                          onClick={() => removeItem(item.key)}
                        >
                          <Trash2 className="size-4" />
                        </button>
                      </div>
                      <div className="mt-2 flex items-center justify-between">
                        <div className="inline-flex items-center gap-1 rounded-lg border border-white/15">
                          <Button
                            type="button"
                            size="icon-xs"
                            variant="ghost"
                            aria-label="Decrease quantity"
                            onClick={() =>
                              updateQuantity(item.key, item.quantity - 1)
                            }
                          >
                            <Minus className="size-3.5" />
                          </Button>
                          <span className="w-6 text-center text-sm">
                            {item.quantity}
                          </span>
                          <Button
                            type="button"
                            size="icon-xs"
                            variant="ghost"
                            aria-label="Increase quantity"
                            onClick={() =>
                              updateQuantity(item.key, item.quantity + 1)
                            }
                          >
                            <Plus className="size-3.5" />
                          </Button>
                        </div>
                        <p className="font-display text-sm text-gold">
                          {formatTaka(item.unitPrice * item.quantity)}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="space-y-3 border-t border-white/10 pt-5">
                <p className="font-display text-xs tracking-[0.18em] text-ember uppercase">
                  Delivery details
                </p>
                <label className="block space-y-1.5">
                  <span className="text-sm text-muted-foreground">Name</span>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Your full name"
                    autoComplete="name"
                    className={cn(
                      "w-full rounded-lg border bg-black/30 px-3 py-2.5 text-sm outline-none transition-colors",
                      "placeholder:text-muted-foreground/60 focus:border-ember/60",
                      touched && !nameOk
                        ? "border-destructive/70"
                        : "border-white/15"
                    )}
                  />
                </label>
                <label className="block space-y-1.5">
                  <span className="text-sm text-muted-foreground">Phone</span>
                  <input
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="01XXXXXXXXX"
                    autoComplete="tel"
                    inputMode="tel"
                    className={cn(
                      "w-full rounded-lg border bg-black/30 px-3 py-2.5 text-sm outline-none transition-colors",
                      "placeholder:text-muted-foreground/60 focus:border-ember/60",
                      touched && !phoneOk
                        ? "border-destructive/70"
                        : "border-white/15"
                    )}
                  />
                </label>
                <label className="block space-y-1.5">
                  <span className="text-sm text-muted-foreground">Address</span>
                  <textarea
                    value={customerAddress}
                    onChange={(e) => setCustomerAddress(e.target.value)}
                    placeholder="House, road, area — Dhaka"
                    autoComplete="street-address"
                    rows={3}
                    className={cn(
                      "w-full resize-none rounded-lg border bg-black/30 px-3 py-2.5 text-sm outline-none transition-colors",
                      "placeholder:text-muted-foreground/60 focus:border-ember/60",
                      touched && !addressOk
                        ? "border-destructive/70"
                        : "border-white/15"
                    )}
                  />
                </label>
                {touched && !canConfirm && (
                  <p className="text-xs text-destructive">
                    Please enter your name, phone, and delivery address.
                  </p>
                )}
              </div>
            </div>
          )}
        </div>

        {!orderConfirmed && items.length > 0 && (
          <SheetFooter className="border-t border-white/10 px-5 py-4">
            <div className="flex w-full items-center justify-between">
              <span className="text-sm text-muted-foreground">Subtotal</span>
              <span className="font-display text-xl text-gold">
                {formatTaka(subtotal)}
              </span>
            </div>
            <Button
              type="button"
              size="lg"
              className="w-full"
              onClick={handleConfirm}
            >
              Confirm order
            </Button>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  )
}

export function CartButton({ className }: { className?: string }) {
  const { itemCount, setCartOpen } = useCart()

  return (
    <Button
      type="button"
      variant="outline"
      size="icon"
      className={className}
      aria-label={`Open cart${itemCount ? `, ${itemCount} items` : ""}`}
      onClick={() => setCartOpen(true)}
    >
      <span className="relative">
        <ShoppingBag className="size-4" />
        {itemCount > 0 && (
          <span className="absolute -top-2 -right-2 flex size-4 items-center justify-center rounded-full bg-ember text-[10px] font-bold text-primary-foreground">
            {itemCount > 9 ? "9+" : itemCount}
          </span>
        )}
      </span>
    </Button>
  )
}
