package pharmacy_ai.backend.model;

import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.*;

@Getter
@Setter
@ToString(exclude = {})
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class OrderCreate {
    @NotBlank(message = "Customer name is required")
    @JsonProperty("customer_name")
    private String customerName;

    @NotBlank(message = "Medicine name is required")
    @JsonProperty("medicine_name")
    private String medicineName;

    @NotNull
    @Min(1)
    private Integer quantity;

    private String dosage = "";
}
