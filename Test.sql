-- phpMyAdmin SQL Dump
-- version 5.2.3
-- https://www.phpmyadmin.net/
--
-- Host: db
-- Generation Time: Feb 25, 2026 at 07:12 AM
-- Server version: 8.0.45
-- PHP Version: 8.3.26

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `Test`
--

-- --------------------------------------------------------

--
-- Table structure for table `orders`
--

CREATE TABLE `orders` (
  `id` int NOT NULL,
  `customer_email` varchar(255) NOT NULL,
  `status` enum('PLACED','REJECTED') NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `orders`
--

INSERT INTO `orders` (`id`, `customer_email`, `status`, `created_at`) VALUES
(2, 'a@b.com', 'PLACED', '2026-02-25 06:58:58'),
(3, 'a@b.com', 'PLACED', '2026-02-25 06:59:24'),
(4, 'a@b.com', 'REJECTED', '2026-02-25 07:00:01');

-- --------------------------------------------------------

--
-- Table structure for table `order_items`
--

CREATE TABLE `order_items` (
  `id` int NOT NULL,
  `order_id` int NOT NULL,
  `product_id` int NOT NULL,
  `qty` int NOT NULL,
  `unit_price` decimal(10,2) NOT NULL
) ;

--
-- Dumping data for table `order_items`
--

INSERT INTO `order_items` (`id`, `order_id`, `product_id`, `qty`, `unit_price`) VALUES
(1, 2, 1, 2, 1500.00),
(2, 2, 3, 1, 12000.00),
(3, 3, 1, 2, 1500.00),
(4, 3, 3, 1, 12000.00);

-- --------------------------------------------------------

--
-- Table structure for table `products`
--

CREATE TABLE `products` (
  `id` int NOT NULL,
  `name` varchar(255) NOT NULL,
  `stock` int NOT NULL,
  `price` decimal(10,2) NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP
) ;

--
-- Dumping data for table `products`
--

INSERT INTO `products` (`id`, `name`, `stock`, `price`, `created_at`) VALUES
(1, 'Keyboard', 1, 1500.00, '2026-02-25 06:24:40'),
(2, 'Mouse', 10, 800.00, '2026-02-25 06:24:40'),
(3, 'Monitor', 0, 12000.00, '2026-02-25 06:24:40'),
(4, 'Laptop', 4, 75000.00, '2026-02-25 06:24:40'),
(5, 'USB Cable', 25, 300.00, '2026-02-25 06:24:40'),
(6, 'Webcam', 8, 2500.00, '2026-02-25 06:24:40'),
(7, 'Headphones', 12, 2000.00, '2026-02-25 06:24:40'),
(8, 'Microphone', 6, 4500.00, '2026-02-25 06:24:40'),
(9, 'SSD 1TB', 7, 6500.00, '2026-02-25 06:24:40'),
(10, 'RAM 16GB', 9, 4000.00, '2026-02-25 06:24:40'),
(11, 'Router', 5, 3000.00, '2026-02-25 06:24:40'),
(12, 'Printer', 3, 9000.00, '2026-02-25 06:24:40'),
(13, 'Tablet', 6, 20000.00, '2026-02-25 06:24:40'),
(14, 'Power Bank', 15, 1500.00, '2026-02-25 06:24:40'),
(15, 'Speaker', 11, 3500.00, '2026-02-25 06:24:40'),
(16, 'Chair', 5, 5000.00, '2026-02-25 06:24:40'),
(17, 'Desk', 3, 8000.00, '2026-02-25 06:24:40'),
(18, 'Graphic Card', 2, 55000.00, '2026-02-25 06:24:40'),
(19, 'CPU', 4, 25000.00, '2026-02-25 06:24:40'),
(20, 'Cooling Fan', 10, 700.00, '2026-02-25 06:24:40');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `orders`
--
ALTER TABLE `orders`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `order_items`
--
ALTER TABLE `order_items`
  ADD PRIMARY KEY (`id`),
  ADD KEY `order_id` (`order_id`),
  ADD KEY `product_id` (`product_id`);

--
-- Indexes for table `products`
--
ALTER TABLE `products`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `name` (`name`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `orders`
--
ALTER TABLE `orders`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `order_items`
--
ALTER TABLE `order_items`
  MODIFY `id` int NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `products`
--
ALTER TABLE `products`
  MODIFY `id` int NOT NULL AUTO_INCREMENT;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `order_items`
--
ALTER TABLE `order_items`
  ADD CONSTRAINT `order_items_ibfk_1` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `order_items_ibfk_2` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE RESTRICT;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
