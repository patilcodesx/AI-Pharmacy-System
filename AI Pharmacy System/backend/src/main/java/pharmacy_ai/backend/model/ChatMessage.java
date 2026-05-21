package pharmacy_ai.backend.model;

import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.validation.constraints.NotBlank;
import lombok.*;

@Getter
@Setter
@ToString(exclude = {})
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ChatMessage {
    @NotBlank(message = "Message cannot be empty")
    private String message;

    @JsonProperty("customer_name")
    private String customerName = "Guest";

    private Boolean voice = false;
}
