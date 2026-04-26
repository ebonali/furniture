import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, phone, address, selectedItems, deliveryZone } = body;

    // TODO: Ideally, you should compute the total securely on the backend instead of trusting the frontend.
    // For WooCommerce API integration:
    const woocommerceUrl = 'https://atoallmarketing.com/wp-json/wc/v3/orders';
    
    // You will need to generate WooCommerce Consumer Key & Secret from WordPress backend
    // Format: wp-admin -> WooCommerce -> Settings -> Advanced -> REST API -> Add Key
    const consumerKey = process.env.WOOCOMMERCE_KEY || ''; // Add to .env.local
    const consumerSecret = process.env.WOOCOMMERCE_SECRET || ''; // Add to .env.local

    if (!consumerKey || !consumerSecret) {
         console.warn("WooCommerce API keys are missing. Skipping WooCommerce order creation.");
         return NextResponse.json({ success: true, message: 'WooCommerce not configured. Returning success for dev.' });
    }

    const authHeader = 'Basic ' + Buffer.from(`${consumerKey}:${consumerSecret}`).toString('base64');

    // Map checkout form data to WooCommerce order schema
    const lineItems = Object.entries(selectedItems).map(([id, data]: [string, any]) => {
      // NOTE: Here id needs to be the actual WooCommerce Product ID.
      // If the headless config uses different IDs, you need to map them back.
      return {
        product_id: parseInt(id, 10), // Assuming id is the WooCommerce product ID
        quantity: data.qty,
      };
    });

    const feeLines = [];
    if (deliveryZone) {
      feeLines.push({
        name: deliveryZone === 'rajshahi' ? 'Delivery (Rajshahi)' : 'Delivery (Outside)',
        total: deliveryZone === 'rajshahi' ? '80' : '150',
      });
    }

    const orderData = {
      payment_method: 'cod',
      payment_method_title: 'Cash on Delivery',
      set_paid: false,
      billing: {
        first_name: name,
        last_name: '',
        address_1: address,
        address_2: '',
        city: '', // Could extract from address if needed
        state: '',
        postcode: '',
        country: 'BD',
        email: 'customer@atoallmarketing.com', // Optional placeholder
        phone: phone,
      },
      shipping: {
        first_name: name,
        last_name: '',
        address_1: address,
        address_2: '',
        city: '',
        state: '',
        postcode: '',
        country: 'BD',
      },
      line_items: lineItems,
      fee_lines: feeLines
    };

    const response = await fetch(woocommerceUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': authHeader
      },
      body: JSON.stringify(orderData)
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("WooCommerce API Error:", errorText);
      return NextResponse.json({ success: false, error: 'WooCommerce order creation failed' }, { status: response.status });
    }

    const newOrder = await response.json();
    return NextResponse.json({ success: true, order: newOrder });

  } catch (error: any) {
    console.error("Checkout API Error:", error.message);
    return NextResponse.json({ success: false, error: 'Server error' }, { status: 500 });
  }
}
