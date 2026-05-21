package pharmacy_ai.backend.model;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class RefillAlert {
    @JsonProperty("customer_name")
    private String customerName;

    @JsonProperty("medicine_name")
    private String medicineName;

    @JsonProperty("days_remaining")
    private Integer daysRemaining;

    @JsonProperty("last_purchase_date")
    private String lastPurchaseDate;
}
