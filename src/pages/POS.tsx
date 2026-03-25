import React, { useState } from 'react';
import { useInventoryStore } from '../store/useInventoryStore';
import { useCartStore } from '../store/useCartStore';
import { useFinanceStore } from '../store/useFinanceStore';
import { Search, ScanBarcode, Minus, Plus, Trash2, Printer, MessageCircle, CreditCard, Banknote, Wallet, Smartphone } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { useCustomerStore } from '../store/useCustomerStore';
import jsPDF from 'jspdf';

export const POS: React.FC = () => {
  const { user } = useAppStore();
  const { products, categories, updateStock } = useInventoryStore();
  const { logPurchase } = useCustomerStore();
  const { 
    items, addItem, removeItem, updateQuantity, 
    customerPhone, setCustomerPhone,
    paymentMode, setPaymentMode,
    subtotal, gstTotal, discountTotal, total, clearCart 
  } = useCartStore();
  const { addCashFlow, recordGST } = useFinanceStore();

  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = products.filter(p => {
    const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.sku.includes(searchQuery);
    return matchesCategory && matchesSearch;
  });

  const handleScanBarcode = (scannedSku?: string) => {
    let skuToSearch = scannedSku;
    if (!skuToSearch) {
       // Manual prompt fallback if the scanner button is clicked manually
       skuToSearch = window.prompt("Ready to Scan: Enter Barcode/SKU Number") || undefined;
    }
    
    if (!skuToSearch) return;

    const matchedProduct = products.find(p => p.sku.toLowerCase() === skuToSearch?.toLowerCase());
    if (matchedProduct) {
      if (matchedProduct.stock > 0) {
        addItem(matchedProduct);
        // Optional: show a mini toast/alert, or just silently add
      } else {
        alert(`Item ${matchedProduct.name} is Out of Stock!`);
      }
    } else {
      alert(`No product found in inventory with SKU: ${skuToSearch}`);
    }
    setSearchQuery(''); 
  };

  const handleCheckout = () => {
    if (items.length === 0) {
      alert('Cart is empty!');
      return;
    }

    const billNo = `AV-${Date.now().toString().slice(-6)}`;

    // 1. Deduct Inventory Stock
    items.forEach(item => {
      updateStock(item.id, -item.cartQuantity);
    });

    // 2. Add to Cash Flow
    addCashFlow({
      amount: total,
      type: 'IN',
      category: 'Sales',
      description: `Bill ${billNo}`,
      paymentMode: paymentMode
    });

    // 3. Add to GST Records
    let cgst = 0, sgst = 0, igst = 0;
    // Simple logic: split GST evenly for CGST and SGST (assuming intra-state sale)
    items.forEach(item => {
      const itemDiscountedTotal = (item.price * item.cartQuantity) - (item.discount * item.cartQuantity);
      const itemGstAmt = (itemDiscountedTotal * item.gst) / 100;
      cgst += itemGstAmt / 2;
      sgst += itemGstAmt / 2;
    });

    recordGST({
      billNo,
      date: new Date().toISOString(),
      taxableAmount: subtotal - discountTotal,
      cgst,
      sgst,
      igst,
      totalGst: gstTotal,
      type: 'B2C'
    });

    if (customerPhone && customerPhone.length === 10) {
      logPurchase(customerPhone, total);
    }

    // 4. Generate Thermal Receipt PDF
    // 80mm width standard thermal roll
    const docHeight = 120 + (items.length * 8);
    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: [80, docHeight]
    });
    
    doc.setFont("courier", "normal");
    
    const printCenter = (text: string, y: number, size = 10, isBold = false) => {
      doc.setFontSize(size);
      doc.setFont("courier", isBold ? "bold" : "normal");
      const textWidth = doc.getTextWidth(text);
      doc.text(text, (80 - textWidth) / 2, y);
    };

    const printLeftRight = (left: string, right: string, y: number, size = 10, isBold = false) => {
      doc.setFontSize(size);
      doc.setFont("courier", isBold ? "bold" : "normal");
      doc.text(left, 5, y);
      const rightWidth = doc.getTextWidth(right);
      doc.text(right, 75 - rightWidth, y);
    };

    let y = 10;
    
    // Header
    printCenter("******************************", y, 12);
    y += 6;
    
    // Auto-scale long shop names
    const printName = (user?.shopName || "Auvictas Mart").toUpperCase();
    const nameSize = printName.length > 15 ? 12 : 16;
    printCenter(printName, y, nameSize, true);
    
    y += 5;

    // Render Address centrally below name
    const printAddress = user?.shopAddress || "123 Market Street, City";
    const addressSize = printAddress.length > 30 ? 8 : 9;
    printCenter(printAddress, y, addressSize, false);

    y += 6;
    printCenter("******************************", y, 12);
    y += 8;

    const dateStr = new Date().toLocaleDateString('en-GB').replace(/\//g, '-');
    const timeStr = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    printLeftRight(`Bill#${billNo.split('-')[1]}`, `${dateStr}  ${timeStr}`, y, 9);
    y += 4;
    printCenter("----------------------------------------", y, 10);
    y += 6;

    // Items
    items.forEach(item => {
      // e.g. "  1 x T-Shirt               Rs 21.90"
      const qtyStr = `${item.cartQuantity} x ${item.name.substring(0, 14)}`;
      const priceStr = `Rs ${(item.price * item.cartQuantity).toFixed(2)}`;
      printLeftRight(`  ${qtyStr}`, priceStr, y, 9);
      y += 6;
    });

    y -= 2;
    printCenter("----------------------------------------", y, 10);
    y += 6;

    // Summary (Savings & Taxes first)
    if (discountTotal > 0) {
      printLeftRight("SAVINGS", `Rs ${discountTotal.toFixed(2)}`, y, 10);
      y += 6;
    }

    // Taxes
    const halfGst = (gstTotal / 2).toFixed(2);
    printLeftRight("CGST", `Rs ${halfGst}`, y, 9);
    y += 5;
    printLeftRight("SGST", `Rs ${halfGst}`, y, 9);
    y += 7;

    printLeftRight(paymentMode, `Rs ${total.toFixed(2)}`, y, 10);
    y += 7;

    printCenter("----------------------------------------", y, 10);
    y += 6;

    printLeftRight("TOTAL AMOUNT", `Rs ${total.toFixed(2)}`, y, 10, true);
    y += 6;

    printCenter("----------------------------------------", y, 10);
    y += 8;

    printCenter("********** THANK YOU! **********", y, 10, true);
    y += 8;

    printCenter(billNo, y, 9);

    // Open/Print the PDF
    window.open(doc.output('bloburl'), '_blank');

    alert(`Bill ${billNo} generated successfully!`);
    clearCart();
  };

  const handleWhatsApp = () => {
    if (items.length === 0) {
      alert('Cart is empty!');
      return;
    }
    if (!customerPhone || customerPhone.length !== 10) {
      alert('Please enter a valid 10-digit customer phone number.');
      return;
    }

    const billNo = `AV-${Date.now().toString().slice(-6)}`;
    
    let text = `🧾 *Auvictas Supermarket* 🧾\n\n`;
    text += `Bill No: ${billNo}\n`;
    text += `Date: ${new Date().toLocaleDateString()}\n\n`;
    text += `*Items:*\n`;
    
    items.forEach(item => {
      text += `${item.name} x${item.cartQuantity} - ₹${(item.price * item.cartQuantity).toFixed(2)}\n`;
    });
    
    text += `\nSubtotal: ₹${subtotal.toFixed(2)}\n`;
    if (discountTotal > 0) text += `Discount: -₹${discountTotal.toFixed(2)}\n`;
    text += `GST: ₹${gstTotal.toFixed(2)}\n`;
    text += `*Total Amount: ₹${total.toFixed(2)}*\n\n`;
    text += `Thank you for shopping with Auvictas!`;

    const encodedText = encodeURIComponent(text);
    const whatsappUrl = `https://wa.me/91${customerPhone}?text=${encodedText}`;
    
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div style={{ display: 'flex', height: 'calc(100vh - 120px)', gap: '24px' }}>
      
      {/* LEFT: PRODUCTS CATALOG */}
      <div className="card" style={{ flex: 3, display: 'flex', flexDirection: 'column', height: '100%' }}>
        
        {/* Search & Filter Header */}
        <div className="flex gap-4" style={{ marginBottom: '16px' }}>
          <div className="search-bar" style={{ flex: 1 }}>
            <Search size={20} />
            <input 
              id="pos-search-input"
              type="text" 
              className="search-input" 
              placeholder="Search product or scan barcode..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => {
                // If user hits Enter (physical scanners fire an Enter keypress after barcode string)
                if (e.key === 'Enter' && searchQuery.trim().length > 0) {
                  handleScanBarcode(searchQuery.trim());
                }
              }}
              autoFocus
            />
          </div>
          <button className="icon-btn" title="Manual Barcode Scan" style={{ background: 'var(--color-bg)' }} onClick={() => handleScanBarcode()}>
            <ScanBarcode size={20} />
          </button>
        </div>

        {/* Category Tabs */}
        <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '16px', borderBottom: '1px solid var(--color-border)', marginBottom: '16px' }}>
          <button 
            className={`btn ${activeCategory === 'All' ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setActiveCategory('All')}
          >
            All
          </button>
          {categories.map(cat => (
            <button 
              key={cat.id} 
              className={`btn ${activeCategory === cat.name ? 'btn-primary' : 'btn-ghost'}`}
              onClick={() => setActiveCategory(cat.name)}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div style={{ flex: 1, overflowY: 'auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '16px', alignContent: 'start' }}>
          {filteredProducts.map(product => (
            <div 
              key={product.id} 
              onClick={() => product.stock > 0 && addItem(product)}
              style={{ 
                border: '1px solid var(--color-border)', 
                borderRadius: 'var(--radius-sm)', 
                padding: '16px',
                cursor: product.stock > 0 ? 'pointer' : 'not-allowed',
                opacity: product.stock > 0 ? 1 : 0.6,
                background: 'var(--color-bg)',
                transition: 'var(--transition)',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px'
              }}
              onMouseOver={(e) => { if(product.stock > 0) e.currentTarget.style.borderColor = 'var(--color-primary)' }}
              onMouseOut={(e) => e.currentTarget.style.borderColor = 'var(--color-border)'}
            >
              <div style={{ 
                height: '80px', 
                display: 'flex', alignItems: 'center', justifyContent: 'center', 
                background: product.image ? `url(${product.image}) center/cover` : 'var(--color-card)', 
                borderRadius: '8px',
                border: product.image ? 'none' : '1px solid var(--color-border)'
              }}>
                {!product.image && <span style={{ fontSize: '32px' }}>📦</span>}
              </div>
              <div style={{ fontWeight: 600, fontSize: '14px', lineHeight: 1.2, height: '34px', overflow: 'hidden' }}>
                {product.name}
              </div>
              <div className="flex justify-between items-center mt-auto">
                <span className="text-primary font-bold">₹{product.price}</span>
                <span style={{ fontSize: '12px', color: product.stock > 0 ? 'var(--color-success)' : 'var(--color-danger)', fontWeight: 600 }}>
                  {product.stock > 0 ? `${product.stock} ${product.unit}` : 'Out'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* RIGHT: BILLING CART */}
      <div className="card" style={{ flex: 2, display: 'flex', flexDirection: 'column', height: '100%', padding: '0' }}>
        
        {/* Customer Info */}
        <div style={{ padding: '20px', borderBottom: '1px solid var(--color-border)', background: 'var(--color-bg)', borderTopLeftRadius: 'var(--radius)', borderTopRightRadius: 'var(--radius)' }}>
          <div className="flex justify-between items-center">
            <h2 style={{ fontSize: '18px' }}>Active Order</h2>
            <div className="flex items-center gap-2">
               <span style={{ fontWeight: 600, fontSize: '14px' }}>+91</span>
               <input 
                 type="tel" 
                 placeholder="Customer mobile..." 
                 className="form-input" 
                 style={{ width: '150px', padding: '6px 10px' }}
                 value={customerPhone}
                 onChange={(e) => setCustomerPhone(e.target.value)}
                 maxLength={10}
               />
            </div>
          </div>
        </div>

        {/* Cart Items */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '20px' }}>
          {items.length === 0 ? (
            <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-text-muted)' }}>
              Scan or select items to add them to the bill.
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {items.map(item => (
                <div key={item.id} className="flex justify-between items-center pb-4" style={{ borderBottom: '1px dashed var(--color-border)' }}>
                   <div style={{ flex: 1 }}>
                     <div style={{ fontWeight: 600, fontSize: '15px' }}>{item.name}</div>
                     <div style={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}>₹{item.price} / {item.unit}</div>
                   </div>
                   
                   <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1" style={{ background: 'var(--color-bg)', borderRadius: 'var(--radius-full)', padding: '4px' }}>
                        <button className="icon-btn" style={{ width: '28px', height: '28px' }} onClick={() => updateQuantity(item.id, item.cartQuantity - 1)}>
                          <Minus size={14} />
                        </button>
                        <span style={{ minWidth: '24px', textAlign: 'center', fontWeight: 600 }}>{item.cartQuantity}</span>
                        <button className="icon-btn" style={{ width: '28px', height: '28px' }} onClick={() => updateQuantity(item.id, item.cartQuantity + 1)}>
                          <Plus size={14} />
                        </button>
                      </div>
                      
                      <div style={{ fontWeight: 600, width: '60px', textAlign: 'right' }}>
                        ₹{(item.price * item.cartQuantity).toFixed(2)}
                      </div>

                      <button className="icon-btn" style={{ color: 'var(--color-danger)' }} onClick={() => removeItem(item.id)}>
                        <Trash2 size={16} />
                      </button>
                   </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Checkout Summary */}
        <div style={{ padding: '20px', borderTop: '1px solid var(--color-border)', background: 'var(--color-bg)', borderBottomLeftRadius: 'var(--radius)', borderBottomRightRadius: 'var(--radius)' }}>
          <div className="flex flex-col gap-2" style={{ marginBottom: '16px' }}>
            <div className="flex justify-between text-secondary text-sm">
              <span>Subtotal</span>
              <span>₹{subtotal.toFixed(2)}</span>
            </div>
            {discountTotal > 0 && (
              <div className="flex justify-between text-sm" style={{ color: 'var(--color-success)' }}>
                <span>Discount</span>
                <span>-₹{discountTotal.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between text-secondary text-sm">
              <span>GST Total</span>
              <span>₹{gstTotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-lg font-bold" style={{ borderTop: '1px dashed var(--color-border)', paddingTop: '8px', marginTop: '4px' }}>
              <span>Total Amount</span>
              <span className="text-primary" style={{ fontSize: '24px', fontFamily: 'var(--font-head)' }}>₹{total.toFixed(2)}</span>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-2" style={{ marginBottom: '16px' }}>
            {['CASH', 'UPI', 'CARD', 'WALLET'].map(mode => (
              <button 
                key={mode} 
                className={`btn ${paymentMode === mode ? 'btn-primary' : 'btn-ghost'}`}
                style={{ fontSize: '12px', padding: '8px', flexDirection: 'column', gap: '4px' }}
                onClick={() => setPaymentMode(mode as any)}
              >
                {mode === 'CASH' && <Banknote size={18} />}
                {mode === 'UPI' && <Smartphone size={18} />}
                {mode === 'CARD' && <CreditCard size={18} />}
                {mode === 'WALLET' && <Wallet size={18} />}
                {mode}
              </button>
            ))}
          </div>

          <div className="flex gap-2">
            <button className="btn btn-outline" style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '4px', height: '64px' }} title="WhatsApp Bill" onClick={handleWhatsApp}>
               <MessageCircle size={18} color="#25D366" /> WhatsApp
            </button>
            <button className="btn btn-primary" onClick={handleCheckout} style={{ flex: 4, height: '64px', fontSize: '18px' }} disabled={items.length === 0}>
               <Printer size={20} /> Checkout & Print
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
