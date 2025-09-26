// Admin Contact Configuration
export const ADMIN_CONFIG = {
  // WhatsApp number (include country code without + sign)
  whatsapp: '918333941245', // Current admin WhatsApp number
  
  // Business details
  businessName: 'Vijaya Diary Milk Parlour',
  businessLocation: 'Singh Nagar, Vijayawada'
}

// Function to format order message for WhatsApp
export const formatWhatsAppMessage = (customerName: string, phoneNumber: string, items: any[], total: number) => {
  const orderItems = items.map(item => 
    `${item.name} (${item.unit}) x ${item.quantity} = ₹${(item.price * item.quantity).toFixed(2)}`
  ).join('\n')

  return `*New Order from ${ADMIN_CONFIG.businessName} Website*

*Customer Details:*
Name: ${customerName}
Phone: ${phoneNumber}

*Order Items:*
${orderItems}

*Total Amount: ₹${total.toFixed(2)}*

Please confirm this order and arrange delivery.`
}