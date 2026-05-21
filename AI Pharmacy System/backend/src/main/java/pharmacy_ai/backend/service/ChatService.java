package pharmacy_ai.backend.service;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import pharmacy_ai.backend.model.ChatMessage;
import pharmacy_ai.backend.model.ChatResponse;

@Slf4j
@Service
@RequiredArgsConstructor
public class ChatService {
    private final FastApiService fastApiService;

    public ChatResponse chat(ChatMessage message){
        log.info("Forwarding chat from '{}' to Python agent", message.getCustomerName());
        return fastApiService.post("/chat", message, ChatResponse.class);
    }
}
