import twilio from "twilio";
const accountSid = "ACa908639a9f24f3bd0d45ba56cbfe0abf";
const authToken = "02d355da985aea75729aba780a94ba9a";
const client = new twilio(accountSid, authToken);

async function sendSMS(smsData) {
  try {
    let phoneNumber = smsData.phone.trim();
    if (!phoneNumber.startsWith("+")) {
      phoneNumber = `+91${phoneNumber}`;
    }
    const message = await client.messages.create({
      body: smsData.body,
      from: "+18706570235", //Twilio number
      to: phoneNumber,
    });

    console.log("✅ SMS sent successfully!");
    console.log("SID:", message.sid);
    console.log("Status:", message.status);
  } catch (error) {
    console.error("❌ SMS sending failed:", error.message);
  }
}

export default sendSMS;
