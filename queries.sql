
/--------------part 2------------------------------------/





CREATE DATABASE Musicana

CREATE TABLE Musicanas(
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(20) NOT NULL DEFAULT "User",
    street VARCHAR(100) NOT NULL ,
    city VARCHAR(50) NOT NULL ,
    phone VARCHAR(20)
)

//1-2
CREATE TABLE Instrument(
    name VARCHAR(20) NOT NULL DEFAULT "User" UNIQUE,
    musical_key VARCHAR(20)  NOT NULL
)

//1-3
CREATE TABLE album(
    id INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(100) NOT NULL UNIQUE,
    copyright_date DATE NOT NULL
)
//1-4
CREATE TABLE song(
    id INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(100) NOT NULL UNIQUE,
    author VARCHAR(100) NOT NULL
)
//1-5
CREATE TABLE musician_instrument (
    musician_id INT,
    instrument_name VARCHAR(50) NOT NULL,

    PRIMARY KEY (musician_id, instrument_name)
    FOREIGN KEY (musician_id) REFERENCES musicians(id),
    FOREIGN KEY (instrument_name) REFERENCES instruments(name),
);

//1-6
CREATE TABLE songs (
    id INT PRIMARY KEY,
    title VARCHAR(100) NOT NULL UNIQUE,
    author VARCHAR(100) NOT NULL,
    album_id INT NOT NULL,

    FOREIGN KEY (album_id) REFERENCES albums(id)
);

//1-7
CREATE TABLE song_musician (
    song_id INT,
    musician_id INT,

    PRIMARY KEY (song_id, musician_id),
    FOREIGN KEY (song_id) REFERENCES songs(id),
    FOREIGN KEY (musician_id) REFERENCES musicians(id)

);

//1-8
CREATE TABLE Musician (
    musician_id INT PRIMARY KEY, 
    name        VARCHAR(100)
);

CREATE TABLE Album (
    album_id    INT PRIMARY KEY,
    title       VARCHAR(100),
    producer_id INT NOT NULL,
FOREIGN KEY (producer_id) REFERENCES Musician(musician_id)
);



