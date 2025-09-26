# WhatsApp Ordering System Setup

## 🚀 Simple Order Management via WhatsApp

Your Vijaya Diary website now uses a simplified ordering system where customers:

1. **Browse Products** on your website
2. **Add items to cart** with quantities
3. **Enter their name and phone number**
4. **Send order via WhatsApp** directly to you

## 📱 Admin Setup

### WhatsApp Number Configuration

The current admin WhatsApp number is set to: **+91 83339 41245**

To change this number:
1. Open `src/lib/admin-config.ts`
2. Update the `whatsapp` field with your actual number (without + sign)
3. Save and restart the development server

```javascript
export const ADMIN_CONFIG = {
  whatsapp: '918333941245', // Your WhatsApp number here
}
```

### Order Message Format

When customers send orders, you'll receive WhatsApp messages like this:

```
*New Order from Vijaya Diary Milk Parlour Website*

*Customer Details:*
Name: John Doe
Phone: +91 9876543210

*Order Items:*
Gold(Full cream) (500 ml) x 2 = ₹76.00
Curd Sachet STD 425g (425 g) x 1 = ₹38.00

*Total Amount: ₹114.00*

Please confirm this order and arrange delivery.
```

## 🔧 Features Available

- **No Complex Checkout**: Customers just enter name and phone
- **Direct WhatsApp Integration**: Orders come straight to your WhatsApp
- **Order Summary**: Complete details including items, quantities, and total
- **Customer Contact**: Direct access to customer phone number
- **Simple Confirmation**: Reply to confirm order and arrange delivery

## 📋 How to Handle Orders

1. **Receive Order**: Order appears in your WhatsApp
2. **Confirm Availability**: Check if products are available
3. **Contact Customer**: Call or message to confirm delivery details
4. **Arrange Delivery**: Coordinate delivery time and address
5. **Collect Payment**: Cash on delivery or as per your preference

## 🎯 Benefits

- **No Payment Processing**: Simple cash-on-delivery model
- **Direct Communication**: WhatsApp makes it personal and immediate
- **No Technical Complexity**: Works with basic WhatsApp on any phone
- **Cost Effective**: No payment gateway fees or complex systems
- **Customer Friendly**: Everyone knows how to use WhatsApp

## 🔄 Alternative: Telegram Integration

If you prefer Telegram over WhatsApp, you can:
1. Create a Telegram bot
2. Update the admin config with bot token and chat ID
3. Orders will be sent to your Telegram instead

The code is ready for both options - just update the configuration file!

---

**Need Help?** The system is designed to be simple. Customers browse your website, add products to cart, enter their details, and send the order to your WhatsApp. You handle everything from there!