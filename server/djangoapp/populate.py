from .models import CarMake, CarModel


def initiate():
    car_make_data = [
        ("NISSAN", "Great cars. Japanese technology"),
        ("Mercedes", "Great cars. German technology"),
        ("Audi", "Great cars. German technology"),
        ("Kia", "Great cars. Korean technology"),
        ("Toyota", "Great cars. Japanese technology"),
    ]
    makes = []
    for name, desc in car_make_data:
        makes.append(CarMake.objects.create(name=name, description=desc))

    car_model_data = [
        ("Pathfinder", "SUV", 2023, 0),
        ("Qashqai", "SUV", 2023, 0),
        ("XTRAIL", "SUV", 2023, 0),
        ("A-Class", "SUV", 2023, 1),
        ("C-Class", "SUV", 2023, 1),
        ("E-Class", "SUV", 2023, 1),
        ("A4", "SUV", 2023, 2),
        ("A5", "SUV", 2023, 2),
        ("A6", "SUV", 2023, 2),
        ("Sorrento", "SUV", 2023, 3),
        ("Carnival", "SUV", 2023, 3),
        ("Cerato", "Sedan", 2023, 3),
        ("Corolla", "Sedan", 2023, 4),
        ("Camry", "Sedan", 2023, 4),
        ("Kluger", "SUV", 2023, 4),
    ]
    for name, typ, year, idx in car_model_data:
        CarModel.objects.create(
            name=name,
            type=typ,
            year=year,
            car_make=makes[idx])
