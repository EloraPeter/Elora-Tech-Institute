const functions = require('firebase-functions');
const admin = require('firebase-admin');
const nodemailer = require('nodemailer');
const axios = require('axios');

admin.initializeApp();

exports.sendPaymentConfirmation = functions.https.onCall(async (data, context) => {
  const paystackSecret = process.env.PAYSTACK_SECRET_KEY;
  if (!paystackSecret) {
    throw new functions.https.HttpsError('failed-precondition', 'Payment verification is not configured.');
  }

  const { reference } = data || {};
  if (typeof reference !== 'string' || !reference.trim()) {
    throw new functions.https.HttpsError('invalid-argument', 'A payment reference is required.');
  }

  try {
    const paystackResponse = await axios.get(
      `https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`,
      { headers: { Authorization: `Bearer ${paystackSecret}` } }
    );

    const transaction = paystackResponse.data?.data;
    if (paystackResponse.data?.status !== true || transaction?.status !== 'success') {
      throw new functions.https.HttpsError('failed-precondition', 'Payment verification failed.');
    }

    const emailUser = process.env.EMAIL_USER;
    const emailPassword = process.env.EMAIL_APP_PASSWORD;
    if (!emailUser || !emailPassword) {
      throw new functions.https.HttpsError('failed-precondition', 'Payment email is not configured.');
    }

    const metadata = transaction.metadata || {};
    const course = metadata.course || 'your course';
    const name = metadata.name || 'there';
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: { user: emailUser, pass: emailPassword },
    });

    const message = `Welcome to Elora Tech Institute, ${name}!

Your payment for ${course} was verified.
Transaction reference: ${reference}

Elora Tech Team`;

    await transporter.sendMail({
      from: `"Elora Tech Institute" <${emailUser}>`,
      to: transaction.email,
      subject: 'Payment confirmation - Elora Tech Institute',
      text: message,
    });

    return { success: true, message: 'Email sent successfully!' };
  } catch (error) {
    if (error instanceof functions.https.HttpsError) throw error;
    console.error('Payment confirmation failed:', error.message);
    throw new functions.https.HttpsError('internal', 'Payment confirmation could not be completed.');
  }
});
