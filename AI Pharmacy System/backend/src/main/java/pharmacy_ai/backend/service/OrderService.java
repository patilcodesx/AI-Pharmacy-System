package pharmacy_ai.backend.service;

import lombok.RequiredArgsConstructor;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.stereotype.Service;
import pharmacy_ai.backend.model.Order;
import pharmacy_ai.backend.model.OrderCreate;

import java.util.List;
import java.util.Map;


@Service
@RequiredArgsConstructor
public class OrderService {
    private final FastApiService fastApiService;
    public List<Order> getAllOrders(){
        return fastApiService.getList("/orders/", new ParameterizedTypeReference<>(){});
    }

    public Order createOrder(OrderCreate orderCreate){
        return fastApiService.post("/orders/", orderCreate, Order.class);
    }

    public Map updateOrderStatus(int orderId, String status){
        return fastApiService.patch("/orders/" + orderId +"/status?status=" + status, Map.class);
    }
}
