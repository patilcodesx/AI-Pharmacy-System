package pharmacy_ai.backend.service;

import org.springframework.beans.factory.annotation.Value;
import lombok.extern.slf4j.Slf4j;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.ResourceAccessException;
import org.springframework.web.client.RestTemplate;

@Slf4j
@Service
public class FastApiService {

    private final RestTemplate restTemplate;
    private final String baseUrl;

    public FastApiService(RestTemplate restTemplate,
                          @Value("${fastapi.base-url}") String baseUrl){
        this.restTemplate = restTemplate;
        this.baseUrl = baseUrl;
    }

    public <T> T get(String path, Class<T> responseType){
        String url = baseUrl + path;
        log.debug("GET {}", url);
        try{
            return restTemplate.getForEntity(url, responseType).getBody();
        } catch(HttpClientErrorException e){
            log.error("FastAPI error GET {}: {}", url, e.getResponseBodyAsString());
            throw e;
        } catch (ResourceAccessException e){
            throw new RuntimeException("Python AI serivce unavailable. Is it running on port 8000?", e);
        }
    }

    public <T> T getList(String path, ParameterizedTypeReference<T> responseType){
        String url = baseUrl + path;
        log.debug("GET list {}", url);
        try{
            return restTemplate.exchange(url, HttpMethod.GET, null,responseType).getBody();
        } catch(ResourceAccessException e){
            throw new RuntimeException("Python AI service unavailable. Is it running on port 8000?", e);
        }
    }

    public <T> T post(String path, Object body, Class<T> responseType){
        String url = baseUrl + path;
        log.debug("POST {}", url);
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        HttpEntity<Object> entity = new HttpEntity<>(body, headers);
        try{
            return restTemplate.postForEntity(url, entity, responseType).getBody();
        } catch(HttpClientErrorException e){
            log.error("FastAPI error POST {}: {}", url, e.getResponseBodyAsString());
            throw e;
        } catch (ResourceAccessException e){
            throw new RuntimeException("Python AI service unavailable. Is it running on port 8000?", e);
        }
    }

    public <T> T patch(String path, Class<T> responseType){
        String url= baseUrl + path;
        log.debug("PATCH {}", url);
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        HttpEntity<Object> entity = new HttpEntity<>(null, headers);
        try{
            return restTemplate.exchange(url, HttpMethod.PATCH, entity, responseType).getBody();
        } catch(ResourceAccessException e){
            throw new RuntimeException("Python AI service unavailable.", e);
        }
    }
}
