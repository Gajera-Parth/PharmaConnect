package com.pharmaconnect.pharma.security;




import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import com.pharmaconnect.pharma.entity.User;
import com.pharmaconnect.pharma.repository.UserRepository;

import java.util.ArrayList;
import java.util.Collection;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class CustomUserDetailsService implements UserDetailsService {

    private UserRepository userRepository;

    public CustomUserDetailsService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Override
    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
        User user = userRepository.findByEmail(email);
        List<GrantedAuthority> authorities = new ArrayList<GrantedAuthority>();
        authorities.add(new SimpleGrantedAuthority("ROLE_USER"));

        if (user != null) {
            return new org.springframework.security.core.userdetails.User(user.getEmail(),
                    user.getPassword(), authorities
                   );
        }else{
            throw new UsernameNotFoundException("Invalid username or password.");
        }
    }

    // private Collection < ? extends GrantedAuthority> mapRolesToAuthorities(Collection <Role> roles) {
    //     Collection < ? extends GrantedAuthority> mapRoles = roles.stream()
    //             .map(role -> new SimpleGrantedAuthority(role.getName()))
    //             .collect(Collectors.toList());
    //     return mapRoles;
    // }
}

