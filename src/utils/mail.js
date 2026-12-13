import Mailgen from "mailgen";
import nodemailer from "nodemailer";

//sets up the global identity ("branding") for every email your app sends using that generator. Instead of typing your app's name, website link, and layout theme into every single email, you define it once right here.

// Configure mailgen by setting a theme and your product info
const sendEmail = async (options) => {
  const mailGenerator = new Mailgen({
    theme: "default",
    product: {
      // Appears in header & footer of e-mails
      name: "Todo Manager",
      link: "https://todomanage.com",
    },
  });

  // Generate the plaintext version of the e-mail (for clients that do not support HTML)
  const emailTextual = mailGenerator.generatePlaintext(options.mailgenContent);

  // Generate an HTML email with the provided contents
  const emailHtml = mailGenerator.generate(options.mailgenContent);

  // Transporter object take email and send it
  const transporter = nodemailer.createTransport({
    host: process.env.MAIL_TRAP_SMPT_HOST,
    port: process.env.MAIL_TRAP_SMPT_PORT,
    auth: {
      user: process.env.MAIL_TRAP_SMPT_USERNAME,
      pass: process.env.MAIL_TRAP_SMPT_PASSWORD,
    },
  });

  const mail = {
    from: "mail.todomanager@example.com",
    to: options.email,
    subject: options.subject,
    text: emailTextual,
    html: emailHtml,
  };

  try {
    await transporter.sendMail(mail);
  } catch (error) {
    console.error(
      "Email service failed. Make sure that you provided your MAILTRAP credentails in the .env file",
    );
    console.error("Error: ", error);
  }
};

// generate content email verify and forgotPassword
const emailVerificationMailGenContent = (username, verificationUrl) => {
  return {
    body: {
      name: username,
      intro: "Welcome to our App! we are excited to have you on board.",
      action: {
        instructions: "To verify email please click on the following button",
        button: {
          color: "#22BC66",
          text: "Verify your email",
          link: verificationUrl,
        },
      },
      outro:
        "Need help, or have questions? Just reply to this email, we'd love to help.",
    },
  };
};

const forgotPasswordMailGenContent = (username, passwordResetUrl) => {
  return {
    body: {
      name: username,
      intro: "We got a request to reset the password of your account",
      action: {
        instructions: "To reset your password click on the following button",
        button: {
          color: "#22BC66",
          text: "Reset password",
          link: passwordResetUrl,
        },
      },
      outro:
        "Need help, or have questions? Just reply to this email, we'd love to help.",
    },
  };
};

export {
  emailVerificationMailGenContent,
  forgotPasswordMailGenContent,
  sendEmail,
};
