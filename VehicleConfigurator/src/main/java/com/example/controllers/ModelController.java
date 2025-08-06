package com.example.controllers;

import java.math.BigDecimal;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.entities.Manufacturer;
import com.example.entities.Model;
import com.example.entities.Segment;
import com.example.services.ManufacturerService;
import com.example.services.ModelService;
import com.example.services.SegmentService;

@RestController
@RequestMapping("/models")
public class ModelController {

    @Autowired
    private ModelService modelService;

    @Autowired
    private ManufacturerService manufacturerService;

    @Autowired
    private SegmentService segmentService;

    // ✅ Get all models
    @GetMapping
    public List<Model> getAllModels() {
        return modelService.getAllModels();
    }

    // ✅ Get model by ID
    @GetMapping("/{id}")
    public Model getModelById(@PathVariable int id) {
        return modelService.getModelById(id);
    }

    // ✅ Add new model
    @PostMapping
    public Model addModel(@RequestBody Model model) {
        return modelService.createModel(model);
    }

    // ✅ Get by manufacturer ID
    @GetMapping("/manufacturer/{id}")
    public List<Model> getByManufacturer(@PathVariable int id) {
        Manufacturer manufacturer = manufacturerService.getManufacturerById(id);
        return modelService.getModelsByManufacturer(manufacturer);
    }

    // ✅ Get by segment ID
    @GetMapping("/segment/{id}")
    public List<Model> getBySegment(@PathVariable int id) {
        Segment segment = segmentService.getSegmentById(id);
        return modelService.getModelsBySegment(segment);
    }

    // ✅ Get by name
    @GetMapping("/name/{name}")
    public Model getByName(@PathVariable String name) {
        return modelService.getModelByName(name);
    }

    // ✅ Get by manufacturer & segment
    @GetMapping("/manufacturer-segment")
    public List<Model> getByManufacturerAndSegment(
        @RequestParam int manufacturerId,
        @RequestParam int segmentId
    ) {
        Manufacturer manufacturer = manufacturerService.getManufacturerById(manufacturerId);
        Segment segment = segmentService.getSegmentById(segmentId);
        return modelService.getModelsByManufacturerAndSegment(manufacturer, segment);
    }

    // ✅ Get by price range
    @GetMapping("/price-range")
    public List<Model> getByPriceRange(
        @RequestParam BigDecimal min,
        @RequestParam BigDecimal max
    ) {
        return modelService.getModelsByPriceRange(min, max);
    }

    // ✅ Get models with minimum quantity
    @GetMapping("/min-qty")
    public List<Model> getByMinQty(@RequestParam int qty) {
        return modelService.getModelsWithMinQty(qty);
    }

    // ✅ Search by model name keyword
    @GetMapping("/search")
    public List<Model> searchByName(@RequestParam String keyword) {
        return modelService.searchModelsByName(keyword);
    }
}
