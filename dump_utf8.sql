-- MySQL dump 10.13  Distrib 9.3.0, for Win64 (x86_64)
--
-- Host: localhost    Database: movie_db
-- ------------------------------------------------------
-- Server version	5.5.5-10.4.32-MariaDB

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `seriesfilm`
--

DROP TABLE IF EXISTS `seriesfilm`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `seriesfilm` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `title` varchar(255) DEFAULT NULL,
  `deskripsi` text DEFAULT NULL,
  `tahun_rilis` int(11) DEFAULT NULL,
  `category` varchar(100) DEFAULT NULL,
  `image` varchar(255) DEFAULT NULL,
  `rating` varchar(20) DEFAULT NULL,
  `isNewEpisode` tinyint(1) DEFAULT 0,
  `isTop10` tinyint(1) DEFAULT 0,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=55 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `seriesfilm`
--

LOCK TABLES `seriesfilm` WRITE;
/*!40000 ALTER TABLE `seriesfilm` DISABLE KEYS */;
INSERT INTO `seriesfilm` VALUES (14,'Don\'t Look Up','Deskripsi seru untuk Don\'t Look Up.',2024,'melanjutkanTonton','/H_DLU.png','4.5/5',0,0),(15,'All of Us Are Dead','Deskripsi seru untuk All of Us Are Dead.',2024,'melanjutkanTonton','/H_AOUAD.png','4.6/5',0,0),(16,'The BATMAN','Deskripsi seru untuk The BATMAN.',2024,'melanjutkanTonton','/H_TB.png','4.2/5',0,0),(17,'A Man Called Otto','Deskripsi seru untuk A Man Called Otto.',2024,'melanjutkanTonton','/H_O.png','4.4/5',0,0),(18,'Alice in Borderland','Deskripsi seru untuk Alice in Borderland.',2024,'melanjutkanTonton','/H_AIB.png','4.9/5',0,0),(19,'Dillan 1991','Deskripsi seru untuk Dillan 1991.',2024,'melanjutkanTonton','/H_D.png','11/100',0,0),(20,'Jurassic World','Deskripsi seru untuk Jurassic World.',2024,'melanjutkanTonton','/H_JW.png','3.2/5',0,0),(21,'Suzume','Deskripsi seru untuk Suzume.',2024,'topRating','/V_S.png',NULL,1,0),(22,'Jurassic World','Deskripsi seru untuk Jurassic World.',2024,'topRating','/V_JW.png',NULL,0,0),(23,'Sonic 2','Deskripsi seru untuk Sonic 2.',2024,'topRating','/V_S2.png',NULL,0,0),(24,'All of Us Are Dead','Deskripsi seru untuk All of Us Are Dead.',2024,'topRating','/V_AOUAD.png',NULL,1,0),(25,'Big Hero 6','Deskripsi seru untuk Big Hero 6.',2024,'topRating','/V_BH6.png',NULL,0,0),(26,'Guardians of the Galaxy','Deskripsi seru untuk Guardians of the Galaxy.',2024,'topRating','/V_GOTG.png',NULL,0,0),(27,'La La Land','Deskripsi seru untuk La La Land.',2024,'topRating','/V_LM.png',NULL,0,0),(28,'Moana','Deskripsi seru untuk Moana.',2024,'topRating','/V_M.png',NULL,0,0),(29,'The Tomorrow War','Deskripsi seru untuk The Tomorrow War.',2024,'filmTrending','/V_TTW.png',NULL,0,1),(30,'Ant-Man','Deskripsi seru untuk Ant-Man.',2024,'filmTrending','/V_AM.png',NULL,0,1),(31,'Guardians of the Galaxy','Deskripsi seru untuk Guardians of the Galaxy.',2024,'filmTrending','/V_GOTG.png',NULL,0,1),(32,'A Man Called Otto','Deskripsi seru untuk A Man Called Otto.',2024,'filmTrending','/V_O.png',NULL,0,1),(33,'La La Land','Deskripsi seru untuk La La Land.',2024,'filmTrending','/V_LM.png',NULL,0,1),(34,'Sonic 2','Deskripsi seru untuk Sonic 2.',2024,'filmTrending','/V_S2.png',NULL,0,1),(35,'All of Us Are Dead','Deskripsi seru untuk All of Us Are Dead.',2024,'filmTrending','/V_AOUAD.png',NULL,0,1),(36,'Big Hero 6','Deskripsi seru untuk Big Hero 6.',2024,'filmTrending','/V_BH6.png',NULL,0,1),(37,'La La Land','Deskripsi seru untuk La La Land.',2024,'rilisBaru','/V_LM.png',NULL,0,1),(38,'Duty After School','Deskripsi seru untuk Duty After School.',2024,'rilisBaru','/V_DAS.png',NULL,1,0),(39,'Big Hero 6','Deskripsi seru untuk Big Hero 6.',2024,'rilisBaru','/V_BH6.png',NULL,0,0),(40,'All of Us Are Dead','Deskripsi seru untuk All of Us Are Dead.',2024,'rilisBaru','/V_AOUAD.png',NULL,1,0),(41,'Missing','Deskripsi seru untuk Missing.',2024,'rilisBaru','/V_Mis.png',NULL,0,0),(42,'Duty After School 2','Deskripsi seru untuk Duty After School 2.',2024,'rilisBaru','/V_DAS.png',NULL,0,0),(43,'Suzume','Deskripsi seru untuk Suzume.',2024,'rilisBaru','/V_S.png',NULL,0,0),(44,'Jurassic World','Deskripsi seru untuk Jurassic World.',2024,'rilisBaru','/V_JW.png',NULL,0,0),(45,'Series 1','Deskripsi seru untuk Series 1.',2024,'seriesPopuler','/v (1).png','5.0',0,0),(46,'Series 2','Deskripsi seru untuk Series 2.',2024,'seriesPopuler','/v (2).png','3.4',0,0),(47,'Series 3','Deskripsi seru untuk Series 3.',2024,'seriesPopuler','/v (3).png','3.5',0,0),(48,'Series 4','Deskripsi seru untuk Series 4.',2024,'seriesPopuler','/v (4).png','3.8',0,0),(49,'Series 5','Deskripsi seru untuk Series 5.',2024,'seriesPopuler','/v (5).png','3.1',0,0),(50,'Series 6','Deskripsi seru untuk Series 6.',2024,'seriesPopuler','/v (6).png','4.8',0,0),(51,'Series 7','Deskripsi seru untuk Series 7.',2024,'seriesPopuler','/v (7).png','3.9',0,0),(52,'Series 8','Deskripsi seru untuk Series 8.',2024,'seriesPopuler','/v (8).png','4.6',0,0),(53,'Series 9','Deskripsi seru untuk Series 9.',2024,'seriesPopuler','/v (9).png','4.3',0,0),(54,'Series 10','Deskripsi seru untuk Series 10.',2024,'seriesPopuler','/v (10).png','3.2',0,0);
/*!40000 ALTER TABLE `seriesfilm` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `fullname` varchar(100) NOT NULL,
  `username` varchar(50) NOT NULL,
  `password` varchar(255) NOT NULL,
  `email` varchar(100) NOT NULL,
  `verification_token` varchar(255) DEFAULT NULL,
  `is_verified` tinyint(1) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `username` (`username`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,'Mutsaqoful Fikry','fikry_keren','$2b$10$pqxoYZIZH/RZG3Y9InfG7ejLLiB1J02acAla8UNTwOblBikOXVAbW','fikrymutsaqoful@gmail.com','e1a7ec83-f0fd-4cf6-96d4-1a08784f3028',0,'2026-03-26 15:29:51'),(2,'Mutsaqoful Fikry','fikry_keren22','$2b$10$r1yaPsKH9z.NbFnQEPbFOuyhiKz/eaaYzrSqqHMQBc2cZaM1Mrb9y','fikrymutsaqoful22@gmail.com','f9e58d93-fed0-4ff5-b1cb-b6350374e0fa',0,'2026-03-26 15:40:44'),(3,'Mulyono','kingSawit','$2b$10$j6e.JHxOrN33/WQsb2MzPOydu4RqWf4j6u7SUC2Q5lATTsQInfWzS','mubaroxakhmad@gmail.com','191759ff-43b6-4b01-ba7d-df0c95203cd2',0,'2026-03-27 04:09:51'),(5,'Mulyono','tukangNgibul','$2b$10$3URXc/SpRkyM2ysYRBksduxubE9bsOqUd6X0Esp0CKAGLM.lbxLJy','mikelazarin2@gmail.com','1ae2e8d7-2228-4ae4-b573-62325128fa35',0,'2026-03-27 04:40:21'),(7,'Mulyono','ujangTembot','$2b$10$QsKfYcf5Yvm7P.UygHdvB.VNc8m36D7JOumKJJ6GoXHGUWXPlCMiu','ujangtembot@gmail.com',NULL,1,'2026-03-27 05:14:16'),(8,'Admin Demo','admindemo','$2b$10$1ZTjsGDcDy0PISmnjvGeDuzQYIotlHaFNGD546S48PDGeKOvdgVcu','admin@demo.com',NULL,1,'2026-03-30 14:36:12');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `watchlist`
--

DROP TABLE IF EXISTS `watchlist`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `watchlist` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `user_id` int(11) NOT NULL,
  `movie_id` int(11) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `unique_watchlist` (`user_id`,`movie_id`)
) ENGINE=InnoDB AUTO_INCREMENT=25 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `watchlist`
--

LOCK TABLES `watchlist` WRITE;
/*!40000 ALTER TABLE `watchlist` DISABLE KEYS */;
INSERT INTO `watchlist` VALUES (3,8,104,'2026-03-31 01:00:44'),(12,8,22,'2026-04-01 03:37:53'),(18,8,24,'2026-04-01 05:22:08'),(19,8,23,'2026-04-01 09:06:09'),(20,8,30,'2026-04-01 14:48:08'),(21,8,29,'2026-04-01 14:48:11'),(22,8,39,'2026-04-02 01:22:29'),(23,8,38,'2026-04-02 01:22:32');
/*!40000 ALTER TABLE `watchlist` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-04-02  9:03:40
