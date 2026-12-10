package com.caixafacil.backend.mapper;

import com.caixafacil.backend.dto.UserRequest;
import com.caixafacil.backend.dto.UserResponse;
import com.caixafacil.backend.entity.User;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface UserMapper {

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "userId", ignore = true)
    @Mapping(target = "password", ignore = true) // A senha será criptografada no Service
    @Mapping(target = "createdAt", ignore = true)
    @Mapping(target = "updatedAt", ignore = true)
    @Mapping(target = "authorities", ignore = true)
    User toEntity(UserRequest request);

    UserResponse toResponse(User user);
}
