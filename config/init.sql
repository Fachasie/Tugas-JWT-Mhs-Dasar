create database if not exists mahasiswa_db_JWT;
use mahasiswa_db_JWT;

create table if not exists users (
id int primary key auto_increment,
email varchar(255) not null unique,
nama varchar(255) not null,
password varchar(255) not null,
createdAT datetime default current_timestamp,
updatedAT datetime default current_timestamp on update current_timestamp
);


create table if not exists mahasiswa (
id int primary key auto_increment,
nama varchar(255) not null,
createdAT datetime default current_timestamp,
updatedAT datetime default current_timestamp on update current_timestamp,
userId int,
constraint fk_mahasiswa_user foreign key (userId) references users(id) on delete set null
);

create table if not exists mata_kuliah (
id int primary key auto_increment,
title varchar(255) not null,
createdAT datetime default current_timestamp,
updatedAT datetime default current_timestamp on update current_timestamp,
userId int,
constraint fk_matkul_user foreign key (userId) references users(id) on delete set null
);

create table if not exists nilai (
id int primary key auto_increment,
indeks varchar(255) not null,
skor int,
createdAT datetime default current_timestamp,
updatedAT datetime default current_timestamp on update current_timestamp,
userId int,
mahasiswaId int,
matkulId int,
constraint fk_nilai_user foreign key (userId) references users(id) on delete set null,
constraint fk_nilai_mahasiswa foreign key (mahasiswaId) references mahasiswa(id) on delete set null,
constraint fk_nilai_matkul foreign key (matkulId) references mata_kuliah(id) on delete set null
);