package com.org.feign;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@FeignClient(name = "AUTHSERVICE")
public interface AuthFeignClient {

	    @GetMapping("/api/v1/auth/get-user-by-id/{userId}")
	    UserDto getUserById(@PathVariable("userId") Integer userId);
	    
	    @GetMapping("/api/v1/auth/get-user-by-username/{username}")
	    UserDto getUserByUsername(@PathVariable("username") Integer userId);
	    
	    

}
