package pharmacy_ai.backend.model;


import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Getter
@Setter
@ToString(exclude = {})
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Table(name="orders")
public class Order {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;
    @JsonProperty("customer_name")
    private String customerName;
    @JsonProperty("medicine_name")
    private String medicineName;
    private Integer quantity;
    private String dosage;
    private String status;
    @JsonProperty("prescription_verified")
    private Boolean prescriptionVerified;
    @JsonProperty("created_at")
    private String createdAt;
    private String notes;
}
