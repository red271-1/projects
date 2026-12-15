<?php

namespace Database\Factories;

use App\Models\Employee;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Employee>
 */
class EmployeeFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'name' => fake()->name(),
            'email' =>fake()->unique()->safeEmail(),
            'start_date' => fake()->date(),
            'department_id' => rand(1,4),
            'type' => fake()->randomElement(['CDI','CDD','temporary','intern']),
        ];
    }
}
