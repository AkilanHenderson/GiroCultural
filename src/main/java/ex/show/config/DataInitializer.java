package ex.show.config;

import ex.show.model.entity.*;
import ex.show.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Configuration
public class DataInitializer {


    @Bean
    CommandLineRunner initData(
            UserRepository userRepository,
            CategoryRepository categoryRepository,
            ShowRepository showRepository,
            ReservationRepository reservationRepository,
            RefundRepository refundRepository,
            PasswordEncoder encoder

    ) {
        return args -> {
            User admin = userRepository.findByEmail("admin@admin.com")
                    .orElseGet(() -> {
                        User u = new User();
                        u.setNome("Admin");
                        u.setEmail("admin@admin.com");
                        u.setSenha(encoder.encode("admin"));
                        u.setRole(Role.ADMIN);
                        u.setAtivo(true);
                        return userRepository.save(u);
                    });



                Category rock = categoryRepository.save(
                        new Category(null, "Rock", true)
                );

                Category pop = categoryRepository.save(
                        new Category(null, "Pop", true)
                );

                Show show1 = new Show();
                show1.setNome("Rock Festival");
                show1.setCategory(rock);
                show1.setDataHora(LocalDateTime.now().plusDays(10));
                show1.setPreco(new BigDecimal("150"));
                show1.setTotalIngressos(100);
                show1.setIngressosDisponiveis(100);
                show1.setAtivo(true);

                Show show2 = new Show();
                show2.setNome("Pop Night");
                show2.setCategory(pop);
                show2.setDataHora(LocalDateTime.now().plusDays(20));
                show2.setTotalIngressos(80);
                show2.setPreco(new BigDecimal("120"));
                show2.setIngressosDisponiveis(80);
                show2.setAtivo(true);

                showRepository.saveAll(List.of(show1, show2));

        };
    }
}
