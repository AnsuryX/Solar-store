import { db } from '@/api/base44Client';
import { useState, useEffect } from 'react';

import { useNavigate } from 'react-router-dom';

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getCartItems, getCartTotal, clearCart } from '../lib/cartStore';
import { Loader2, Lock } from 'lucide-react';

export default function Checkout() {
  const navigate = useNavigate();
  const [items, setItems] = useState(getCartItems());
  const [submitting, setSubmitting] = useState(false);
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    shipping_name: '', shipping_email: '', shipping_phone: '',
    shipping_address: '', shipping_city: '', shipping_state: '', shipping_zip: '',
  });

  const total = getCartTotal();
  const shipping = total > 500 ? 0 : 49;
  const tax = total * 0.16; // Kenya VAT 16%
  const grandTotal = total + shipping + tax;

  // Progress bar percentage
  const filledFields = Object.values(form).filter(v => v.trim()).length;
  const progress = Math.round((filledFields / 7) * 100);

  useEffect(() => {
    if (items.length === 0) navigate('/cart');
  }, [items, navigate]);

  const update = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    await db.entities.Order.create({
      items: items.map(i => ({
        product_id: i.product_id,
        product_name: i.product_name,
        price: i.price,
        quantity: i.quantity,
        image_url: i.image_url,
      })),
      subtotal: total,
      shipping,
      tax: Math.round(tax * 100) / 100,
      total: Math.round(grandTotal * 100) / 100,
      status: 'pending',
      ...form,
    });

    clearCart();
    navigate('/order-confirmed');
  };

  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      {/* Progress Ray */}
      <div className="fixed top-0 left-0 right-0 h-[2px] bg-muted z-50">
        <div
          className="h-full bg-primary transition-all duration-700"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="text-center mb-10">
        <h1 className="font-heading text-3xl font-bold text-foreground mb-2">Checkout</h1>
        <p className="text-sm text-muted-foreground">Secure checkout · M-Pesa & card accepted · Nairobi delivery</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Contact */}
        <section>
          <h2 className="font-heading font-semibold text-foreground mb-4 flex items-center gap-2">
            <span className="w-6 h-6 bg-foreground text-background rounded-full text-xs flex items-center justify-center font-bold">1</span>
            Contact Information
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label className="text-xs text-muted-foreground">Full Name</Label>
              <Input
                required
                value={form.shipping_name}
                onChange={e => update('shipping_name', e.target.value)}
                className="rounded-sm mt-1 border-border"
                placeholder="John Doe"
              />
            </div>
            <div>
              <Label className="text-xs text-muted-foreground">Email</Label>
              <Input
                type="email"
                required
                value={form.shipping_email}
                onChange={e => update('shipping_email', e.target.value)}
                className="rounded-sm mt-1 border-border"
                placeholder="john@example.com"
              />
            </div>
            <div className="md:col-span-2">
              <Label className="text-xs text-muted-foreground">Phone</Label>
              <Input
                type="tel"
                required
                value={form.shipping_phone}
                onChange={e => update('shipping_phone', e.target.value)}
                className="rounded-sm mt-1 border-border"
                placeholder="(555) 000-0000"
              />
            </div>
          </div>
        </section>

        {/* Shipping */}
        <section>
          <h2 className="font-heading font-semibold text-foreground mb-4 flex items-center gap-2">
            <span className="w-6 h-6 bg-foreground text-background rounded-full text-xs flex items-center justify-center font-bold">2</span>
            Shipping Address
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <Label className="text-xs text-muted-foreground">Street Address</Label>
              <Input
                required
                value={form.shipping_address}
                onChange={e => update('shipping_address', e.target.value)}
                className="rounded-sm mt-1 border-border"
                placeholder="123 Solar St"
              />
            </div>
            <div>
              <Label className="text-xs text-muted-foreground">City</Label>
              <Input
                required
                value={form.shipping_city}
                onChange={e => update('shipping_city', e.target.value)}
                className="rounded-sm mt-1 border-border"
                placeholder="Nairobi"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-xs text-muted-foreground">State</Label>
                <Input
                  required
                  value={form.shipping_state}
                  onChange={e => update('shipping_state', e.target.value)}
                  className="rounded-sm mt-1 border-border"
                  placeholder="Nairobi County"
                />
              </div>
              <div>
                <Label className="text-xs text-muted-foreground">ZIP Code</Label>
                <Input
                  required
                  value={form.shipping_zip}
                  onChange={e => update('shipping_zip', e.target.value)}
                  className="rounded-sm mt-1 border-border"
                  placeholder="00100"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Order Review */}
        <section className="border hairline border-border rounded-sm p-6">
          <h2 className="font-heading font-semibold text-foreground mb-4">Order Review</h2>
          <div className="space-y-3 mb-4">
            {items.map(item => (
              <div key={item.product_id} className="flex justify-between text-sm">
                <span className="text-muted-foreground">{item.product_name} × {item.quantity}</span>
                <span className="font-heading font-semibold">KSh {(item.price * item.quantity).toLocaleString()}</span>
              </div>
            ))}
          </div>
          <div className="border-t hairline border-border pt-3 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span>KSh {total.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Shipping</span>
              <span>{shipping === 0 ? 'Free' : `KSh ${shipping}`}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">VAT (16%)</span>
              <span>KSh {tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-heading font-bold text-lg pt-2 border-t hairline border-border">
              <span>Total</span>
              <span>KSh {grandTotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
            </div>
          </div>
        </section>

        <Button
          type="submit"
          disabled={submitting}
          size="lg"
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-heading font-semibold rounded-sm"
        >
          {submitting ? (
            <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Processing...</>
          ) : (
            <><Lock className="w-4 h-4 mr-2" /> Place Order — KSh {grandTotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}</>
          )}
        </Button>
      </form>
    </div>
  );
}