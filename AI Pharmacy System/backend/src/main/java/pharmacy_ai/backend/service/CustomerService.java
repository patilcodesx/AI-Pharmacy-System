package pharmacy_ai.backend.service;

import lombok.RequiredArgsConstructor;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.stereotype.Service;
import pharmacy_ai.backend.model.RefillAlert;

import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class CustomerService {
    private final FastApiService fastApiService;

    public List<RefillAlert> getRefillAlerts(){
        return fastApiService.getList("/customers/refill-alerts", new ParameterizedTypeReference<>() {});
    }

    public List<Map> getCustomerHistory(String customerName){
        return fastApiService.getList("/customers/" + customerName + "/history", new ParameterizedTypeReference<>() {});
    }
}
