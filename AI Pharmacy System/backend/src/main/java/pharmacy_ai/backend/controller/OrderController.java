package pharmacy_ai.backend.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import pharmacy_ai.backend.model.Order;
import pharmacy_ai.backend.model.OrderCreate;
import pharmacy_ai.backend.service.OrderService;
import jakarta.validation.Valid;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/orders")
@RequiredArgsConstructor
public class OrderController {
    private final OrderService orderService;

    @GetMapping
    public ResponseEntity<List<Order>> getAll(){
        return ResponseEntity.ok(orderService.getAllOrders());
    }

    @PostMapping
    public ResponseEntity<Order> create(@Valid @RequestBody OrderCreate orderCreate){
        return ResponseEntity.status(HttpStatus.CREATED).body(orderService.createOrder(orderCreate));
    }

    @PatchMapping("/{orderId}/status")
    public ResponseEntity<Map> updateStatus(@PathVariable int orderId, @RequestParam String status){
        return ResponseEntity.ok(orderService.updateOrderStatus(orderId, status));
    }
}
