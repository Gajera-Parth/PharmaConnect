package com.pharmaconnect.pharma.service.serviceImpl;

import java.io.IOException;
import java.nio.charset.StandardCharsets;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.ClassPathResource;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;
import org.springframework.util.FileCopyUtils;

import com.pharmaconnect.pharma.service.EmailService;
import com.pharmaconnect.pharma.utils.EmailDetails;

import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;


@Service
public class EmailServiceImpl implements EmailService {

    @Autowired
    private JavaMailSender javaMailSender;

    @Value("${mail.username}")
    private String sender;

    public String sendHtmlMail(EmailDetails details) {
    try {
        // Read HTML template
        String template = readHtmlTemplate("email-template.html");

        // Replace placeholders with actual data
        String emailBody = template.replace("[FirstName]", details.getFirstName())
                                    .replace("[LastName]", details.getLastName())
                                   .replace("[Address]", details.getAddress())
                                   .replace("[Email]", details.getEmail())
                                   .replace("[BloodGroup]", details.getBloodGroup())
                                   .replace("[Phone]", details.getPhone())
                                   .replace("[Age]", details.getAge())
                                   .replace("[PreviouslyDonated]", details.getDonatedPreviously().toString());
                                   // Add more replacements as needed

        // Create a MIME message
        MimeMessage mimeMessage = javaMailSender.createMimeMessage();

        // Using MimeMessageHelper to set the content and details
        MimeMessageHelper helper = new MimeMessageHelper(mimeMessage, true, "UTF-8");
        helper.setFrom(sender);
        helper.setTo(details.getRecipient());
        helper.setSubject(details.getSubject());
        helper.setText(emailBody, true); // true indicates HTML content

        // Sending the mail
        javaMailSender.send(mimeMessage);

        return "Mail Sent Successfully...";
    } catch (MessagingException | IOException e) {
        return "Error while Sending Mail";
    }
}


private String readHtmlTemplate(String templatePath) throws IOException {
    ClassPathResource resource = new ClassPathResource(templatePath);
    byte[] templateBytes = FileCopyUtils.copyToByteArray(resource.getInputStream());
    return new String(templateBytes, StandardCharsets.UTF_8);
}
   
}




