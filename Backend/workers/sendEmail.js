import {Resend} from 'resend';

let apikey='re_c4AoqjoU_Hm8T16oxwdEDW941X4Hm8hFj'; //clerk

const resend= new Resend(apikey);

async function sendEmail(emailData){
    const {data, error} = await resend.emails.send({
        from: 'noor@noorein.dev',
        to: emailData.to,
        subject: emailData.subject,
        html: emailData.body,
      });


      if (error) {
        return console.log({error});
    }

    console.log({data});

}



export default sendEmail;