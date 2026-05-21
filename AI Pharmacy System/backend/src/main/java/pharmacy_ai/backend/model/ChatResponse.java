package pharmacy_ai.backend.model;

import lombok.*;

@Getter
@Setter
@ToString(exclude = {})
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ChatResponse {
    private String response;
}
