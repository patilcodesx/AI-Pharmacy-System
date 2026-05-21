package pharmacy_ai.backend.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import pharmacy_ai.backend.model.Medicine;
import pharmacy_ai.backend.service.MedicineService;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/medicines")
@RequiredArgsConstructor
public class MedicineController {
    private final MedicineService medicineService;

    @GetMapping
    public ResponseEntity<List<Medicine>> getAll(){
        return ResponseEntity.ok(medicineService.getAllMedicine());
    }

    @GetMapping("/{name}")
    public ResponseEntity<Medicine> getOne(@PathVariable String name){
        return ResponseEntity.ok(medicineService.getMedicineByName(name));
    }

    @PatchMapping("/{name}/stock")
    public ResponseEntity<Map> updateStock(@PathVariable String name, @RequestParam int quantity){
        return ResponseEntity.ok(medicineService.updateStock(name, quantity));
    }
}
