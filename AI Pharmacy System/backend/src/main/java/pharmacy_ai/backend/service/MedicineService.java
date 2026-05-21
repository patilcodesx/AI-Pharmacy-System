package pharmacy_ai.backend.service;

import lombok.RequiredArgsConstructor;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.stereotype.Service;
import pharmacy_ai.backend.model.Medicine;

import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class MedicineService {
    private final FastApiService fastApiService;

    public List<Medicine> getAllMedicine(){
        return fastApiService.getList("/medicines/", new ParameterizedTypeReference<>() {});
    }

    public Medicine getMedicineByName(String name){
        return fastApiService.get("/medicines/" + name, Medicine.class);
    }

    public Map updateStock(String name, int quantity){
        return fastApiService.patch("/medicines/" + name + "/stock?quantity=" + quantity, Map.class);
    }
}
