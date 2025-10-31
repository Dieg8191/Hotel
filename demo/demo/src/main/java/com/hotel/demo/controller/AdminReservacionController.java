package com.hotel.demo.controller;
import com.hotel.demo.model.Reservacion;
import com.hotel.demo.service.ReservacionService;
import com.hotel.demo.repository.ReservaRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/reservaciones")
@CrossOrigin(origins = "http://localhost:3000")
public class AdminReservacionController {

    private final ReservaRepository reservacionRepository;
    public AdminReservacionController(ReservaRepository reservacionRepository, ReservacionService reservacionService) {
        this.reservacionRepository = reservacionRepository;
    }

    @GetMapping
    public List<Reservacion> listarTodas() {
        return reservacionRepository.findAll();
    }

    @GetMapping("/{id}")
    public Reservacion detalle(@PathVariable Long id) {
        return reservacionRepository.findById(id).orElseThrow(() -> new RuntimeException("Reservación no encontrada"));
    }

    @PostMapping
    public Reservacion crear(@RequestBody Reservacion r) {
        // En admin permitimos crear/forzar reservas
        return reservacionRepository.save(r);
    }

    @PutMapping("/{id}")
    public Reservacion editar(@PathVariable Long id, @RequestBody Reservacion datos) {
        Reservacion existente = reservacionRepository.findById(id).orElseThrow(() -> new RuntimeException("Reservación no encontrada"));
        existente.setFechaLlegada(datos.getFechaLlegada());
        existente.setFechaSalida(datos.getFechaSalida());
        existente.setPrecioTotal(datos.getPrecioTotal());
        existente.setEstado(datos.getEstado());
        existente.setNombreCompleto(datos.getNombreCompleto());
        existente.setCorreo(datos.getCorreo());
        existente.setDireccion(datos.getDireccion());
        existente.setCelular(datos.getCelular());
        // No tocamos items aquí (puedes exponer endpoints para eso)
        return reservacionRepository.save(existente);
    }

    @DeleteMapping("/{id}")
    public void eliminar(@PathVariable Long id) {
        reservacionRepository.deleteById(id);
    }
}