package com.pharmaconnect.pharma.service;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.ClassPathResource;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;
import org.springframework.util.FileCopyUtils;
import com.pharmaconnect.pharma.model.EmailDetails;
import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;

@Service
public class EmailService {

    @Autowired
    private JavaMailSender javaMailSender;

    @Value("${mail.username}")
    private String sender;

    // To send a simple email
    public String sendHtmlMail(EmailDetails details) {
        try {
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

            MimeMessage mimeMessage = createMimeMessage(details);
            setMimeMessageContent(mimeMessage, details.getRecipient(), details.getSubject(), emailBody);

            javaMailSender.send(mimeMessage);

            return "Mail Sent Successfully...";
        } catch (MessagingException | IOException e) {
            return "Error while Sending Mail";
        }
    }

    private MimeMessage createMimeMessage(EmailDetails details) {
        return javaMailSender.createMimeMessage();
    }

    private void setMimeMessageContent(MimeMessage mimeMessage, String recipient, String subject, String emailBody)
            throws MessagingException {
        MimeMessageHelper helper = new MimeMessageHelper(mimeMessage, true, "UTF-8");
        helper.setFrom(sender);
        helper.setTo(recipient);
        helper.setSubject(subject);
        helper.setText(emailBody, true); // true indicates HTML content
    }

    private String readHtmlTemplate(String templatePath) throws IOException {
        ClassPathResource resource = new ClassPathResource(templatePath);
        byte[] templateBytes = FileCopyUtils.copyToByteArray(resource.getInputStream());
        return new String(templateBytes, StandardCharsets.UTF_8);
    }
}
