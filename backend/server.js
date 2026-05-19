
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;


app.use(cors({
  origin: [
    'http://localhost:5173',
    'https://cityprofessionals.vercel.app' 
  ],
  methods: ['GET', 'POST'],
  allowedHeaders: ['Content-Type'],
  credentials: true
}));

app.use(express.json());


app.get('/api/health', (req, res) => {
  res.status(200).json({ status: "healthy", timestamp: new Date() });
});


app.post('/api/contact', (req, res) => {
  const { name, phone, service } = req.body;

  if (!name || name.trim() === '') {
    return res.status(400).json({ success: false, error: "Validation Failure: Name field is required." });
  }

  if (!phone || phone.trim().length < 10) {
    return res.status(400).json({ success: false, error: "Validation Failure: Provide a valid structural phone number." });
  }

  console.log('============= NEW LOGISTICS INQUIRY RECEIVED =============');
  console.log(`Timestamp: ${new Date().toISOString()}`);
  console.log(`Customer Name: ${name.trim()}`);
  console.log(`Phone Contact: ${phone.trim()}`);
  console.log(`Selected Suite: ${service}`);
  console.log('==========================================================');


  return res.status(200).json({
    success: true,
    message: "Inquiry successfully cataloged into logistics routing matrix.",
    receivedData: { name: name.trim(), service }
  });
});


app.use((err, req, res, next) => {
  console.error('Internal Server Exception:', err.stack);
  res.status(500).json({ success: false, error: "An absolute internal system fault occurred." });
});


app.listen(PORT, () => {
  console.log(`🚀 Logistics Routing Server running beautifully in ${process.env.NODE_ENV || 'development'} mode on http://localhost:${PORT}`);
});