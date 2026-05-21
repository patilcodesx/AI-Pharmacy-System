package pharmacy_ai.backend.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import pharmacy_ai.backend.model.Order;

public interface OrderRepository extends JpaRepository<Order, Long> {

}
