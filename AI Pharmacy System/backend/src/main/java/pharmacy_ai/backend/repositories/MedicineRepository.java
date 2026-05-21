package pharmacy_ai.backend.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import pharmacy_ai.backend.model.Medicine;

import java.util.Optional;

public interface MedicineRepository extends JpaRepository<Medicine, Long> {
    Optional<Medicine> findByNameIgnoreCase(String name);
}
