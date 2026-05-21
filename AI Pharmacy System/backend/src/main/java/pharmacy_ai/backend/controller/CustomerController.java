package pharmacy_ai.backend.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import pharmacy_ai.backend.model.RefillAlert;
import pharmacy_ai.backend.service.CustomerService;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/customers")
@RequiredArgsConstructor
public class CustomerController {
    private final CustomerService customerService;

    @GetMapping("/refill-alerts")
    public ResponseEntity<List<RefillAlert>> getAlerts(){
        return ResponseEntity.ok(customerService.getRefillAlerts());
    }

  @GetMapping("/{customerName}/history")
public ResponseEntity<List<Map>> getHistory(@PathVariable String customerName) {
    return ResponseEntity.ok(customerService.getCustomerHistory(customerName));
}
}
