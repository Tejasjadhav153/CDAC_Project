package com.example.services;

import java.math.BigDecimal;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.entities.Manufacturer;
import com.example.entities.Model;
import com.example.entities.Segment;
import com.example.repositories.ModelRepository;

@Service
public class ModelService {

    @Autowired
    private ModelRepository modelRepository;

    // ✅ Get all
    public List<Model> getAllModels() {
        return modelRepository.findAll();
    }

    // ✅ Create
    public Model createModel(Model model) {
        return modelRepository.save(model);
    }

    // ✅ Get by ID
    public Model getModelById(int id) {
        return modelRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Model not found with ID " + id));
    }

    // ✅ Get by manufacturer
    public List<Model> getModelsByManufacturer(Manufacturer manufacturer) {
        return modelRepository.findByManufacturer(manufacturer);
    }

    // ✅ Get by segment
    public List<Model> getModelsBySegment(Segment segment) {
        return modelRepository.findBySegment(segment);
    }

    // ✅ Get by name
    public Model getModelByName(String modelName) {
        return modelRepository.findByModelName(modelName);
    }

    // ✅ Get by manufacturer & segment
    public List<Model> getModelsByManufacturerAndSegment(Manufacturer manufacturer, Segment segment) {
        return modelRepository.findByManufacturerAndSegment(manufacturer, segment);
    }

    // ✅ Get by price range
    public List<Model> getModelsByPriceRange(BigDecimal min, BigDecimal max) {
        return modelRepository.findByPriceBetween(min, max);
    }

    // ✅ Get with min quantity
    public List<Model> getModelsWithMinQty(int qty) {
        return modelRepository.findByMinQtyGreaterThanEqual(qty);
    }

    // ✅ Search by keyword
    public List<Model> searchModelsByName(String keyword) {
        return modelRepository.findByModelNameContainingIgnoreCase(keyword);
    }
}
