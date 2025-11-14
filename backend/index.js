const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
const stripe = require("stripe")(process.env.PAYMENT_KEY);

const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.1yoqumf.mongodb.net/?appName=Cluster0`;

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

async function run() {
  try {
    await client.connect();

    const db = client.db("digitalProductStoreDB");
    productsCollection = db.collection("products");
    ordersCollection = db.collection("orders");
    paymentsCollection = db.collection("payments");

    await client.db("admin").command({ ping: 1 });
    console.log(
      "Pinged your deployment. You successfully connected to MongoDB!"
    );
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);

app.get("/", (req, res) => {
  res.send("Welcome to the Digital Product Store API");
});


app.post("/products", async (req, res) => {
  try {
    if (!productsCollection) {
      return res
        .status(500)
        .json({ success: false, message: "Database not initialized yet" });
    }

    const { name, description, price, image_url, category } = req.body;


    if (!name || !description || !price) {
      return res.status(400).json({
        success: false,
        message: "name, description and price are required",
      });
    }

    const product = {
      name,
      description,
      price: Number(price),
      image_url: image_url || null,
      category: category || "uncategorized",
      created_at: new Date(),
    };

    const result = await productsCollection.insertOne(product);

    return res.status(201).json({
      success: true,
      message: "Product added successfully",
      productId: result.insertedId,
      product,
    });
  } catch (error) {
    console.error("Error adding product:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to add product",
    });
  }
});


app.get("/products", async (req, res) => {
  try {
    if (!productsCollection) {
      return res
        .status(500)
        .json({ success: false, message: "Database not initialized yet" });
    }

    const products = await productsCollection.find().toArray();
    res.json({ success: true, products });
  } catch (error) {
    console.error("Error fetching products:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch products",
    });
  }
});

app.get("/products/:id", async (req, res) => {
  try {
    const id = req.params.id;

    const product = await productsCollection.findOne({
      _id: new ObjectId(id),
    });

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.json({ success: true, product });
  } catch (error) {
    console.error("Error fetching product:", error);
    res.status(500).json({
      success: false,
      message: "Failed to load product",
    });
  }
});

app.post("/orders", async (req, res) => {
  try {
    if (!ordersCollection || !productsCollection) {
      return res.status(500).json({ error: "Database not initialized yet" });
    }

    const { items, customerEmail } = req.body;

    if (!customerEmail || !items || !items.length) {
      return res
        .status(400)
        .json({ error: "customerEmail and items are required" });
    }

    // 1. Fetch all products by ids
    const productIds = items.map((i) => new ObjectId(i.productId));
    const products = await productsCollection
      .find({ _id: { $in: productIds } })
      .toArray();

    if (products.length !== items.length) {
      return res.status(400).json({ error: "Some products not found" });
    }


    let totalAmount = 0;
    const orderItems = items.map((item) => {
      const product = products.find((p) => p._id.toString() === item.productId);
      const price = Number(product.price) || 0;
      const quantity = Number(item.quantity) || 1;
      totalAmount += price * quantity;

      return {
        product_id: product._id,
        name: product.name,
        price,
        quantity,
      };
    });


    const orderDoc = {
      customer_email: customerEmail,
      items: orderItems, 
      total_amount: totalAmount,
      status: "pending",
      stripe_payment_intent_id: null,
      created_at: new Date(),
    };

    const result = await ordersCollection.insertOne(orderDoc);

    res.status(201).json({
      message: "Order created",
      orderId: result.insertedId.toString(),
      totalAmount,
      status: "pending",
    });
  } catch (error) {
    console.error("Error creating order:", error);
    res.status(500).json({ error: "Something went wrong" });
  }
});

app.get("/payments", async (req, res) => {
  try {
    const userEmail = req.query.email;
    console.log(req.decoded);
    if (req.decoded.email !== userEmail) {
      return res.status(403).send({ message: "Forbidden access" });
    }
    if (!userEmail) {
      return res
        .status(400)
        .json({ message: "Missing required query parameter: email" });
    }

    
    const filter = { email: userEmail };
    const options = { sort: { paid_at: -1 } }; 


    const payments = await paymentsCollection.find(filter, options).toArray();

    res.json(payments);
  } catch (error) {
    console.error("Error fetching payment history:", error);
    res.status(500).json({ message: "Failed to get payments" });
  }
});

// POST /orders/:id/payment - create Stripe PaymentIntent
// app.post("/orders/:id/payment", async (req, res) => {
//   try {
//     if (!ordersCollection) {
//       return res
//         .status(500)
//         .json({ error: "Database not initialized yet" });
//     }

//     const orderId = req.params.id;
//     const order = await ordersCollection.findOne({
//       _id: new ObjectId(orderId),
//     });

//     if (!order) {
//       return res.status(404).json({ error: "Order not found" });
//     }

//     const paymentIntent = await stripe.paymentIntents.create({
//       amount: Math.round(order.total_amount * 100), // cents
//       currency: "usd",
//       metadata: { order_id: order._id.toString() },
//     });

//     // save stripe paymentIntent id on order
//     await ordersCollection.updateOne(
//       { _id: order._id },
//       { $set: { stripe_payment_intent_id: paymentIntent.id } }
//     );

//     res.json({ clientSecret: paymentIntent.client_secret });
//   } catch (err) {
//     console.error("Error creating payment intent:", err);
//     res.status(500).json({ error: "Failed to create payment intent" });
//   }
// });
app.post("/payments", async (req, res) => {
  try {
    const { productId, email, amount, paymentMethod, transactionId } = req.body;


    const paymentDoc = {
      productId,
      email, 
      amount, 
      paymentMethod, 
      transactionId, 
      paid_at: new Date(),
      paid_at_string: new Date().toISOString(),
    };

    const result = await paymentsCollection.insertOne(paymentDoc);

    res.status(201).send({
      message: "Payment recorded successfully",
      insertedId: result.insertedId,
    });
  } catch (error) {
    console.error("Payment processing failed:", error);
    res.status(500).send({ message: "Failed to record payment" });
  }
});

// // PATCH /orders/:id/status - update order status
// app.patch("/orders/:id/status", async (req, res) => {
//   try {
//     if (!ordersCollection) {
//       return res
//         .status(500)
//         .json({ error: "Database not initialized yet" });
//     }

//     const orderId = req.params.id;
//     const { status } = req.body;

//     if (!status) {
//       return res.status(400).json({ error: "status is required" });
//     }

//     await ordersCollection.updateOne(
//       { _id: new ObjectId(orderId) },
//       { $set: { status } }
//     );

//     res.json({ message: "Order updated", status });
//   } catch (err) {
//     console.error("Error updating order status:", err);
//     res.status(500).json({ error: "Failed to update order status" });
//   }
// });

app.post("/create-payment-intent", async (req, res) => {
  const amountInCents = req.body.amountInCents;
  try {
    const paymentIntent = await stripe.paymentIntents.create({
      amount: amountInCents, 
      currency: "usd",
      payment_method_types: ["card"],
    });

    res.json({ clientSecret: paymentIntent.client_secret });
  } catch (err) {
    console.error("Error creating payment intent:", err);
    res.status(500).json({ error: "Failed to create payment intent" });
  }
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
