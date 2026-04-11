IF DB_ID('MusifyDB') IS NULL
BEGIN
    CREATE DATABASE MusifyDB;
END
GO

USE MusifyDB;
GO

IF OBJECT_ID('sp_Auth_RegisterUser', 'P') IS NOT NULL DROP PROCEDURE sp_Auth_RegisterUser;
IF OBJECT_ID('sp_Auth_Login', 'P') IS NOT NULL DROP PROCEDURE sp_Auth_Login;
IF OBJECT_ID('sp_User_GetProfile', 'P') IS NOT NULL DROP PROCEDURE sp_User_GetProfile;
IF OBJECT_ID('sp_Admin_AddLanguage', 'P') IS NOT NULL DROP PROCEDURE sp_Admin_AddLanguage;
IF OBJECT_ID('sp_Admin_AddCategory', 'P') IS NOT NULL DROP PROCEDURE sp_Admin_AddCategory;
IF OBJECT_ID('sp_Admin_GetPendingSongs', 'P') IS NOT NULL DROP PROCEDURE sp_Admin_GetPendingSongs;
IF OBJECT_ID('sp_Admin_ApproveSong', 'P') IS NOT NULL DROP PROCEDURE sp_Admin_ApproveSong;
IF OBJECT_ID('sp_Admin_RejectSong', 'P') IS NOT NULL DROP PROCEDURE sp_Admin_RejectSong;
IF OBJECT_ID('sp_Admin_GetDashboardCounts', 'P') IS NOT NULL DROP PROCEDURE sp_Admin_GetDashboardCounts;
IF OBJECT_ID('sp_Artist_CreateProfile', 'P') IS NOT NULL DROP PROCEDURE sp_Artist_CreateProfile;
IF OBJECT_ID('sp_Artist_GetMySongs', 'P') IS NOT NULL DROP PROCEDURE sp_Artist_GetMySongs;
IF OBJECT_ID('sp_Artist_DeleteSong', 'P') IS NOT NULL DROP PROCEDURE sp_Artist_DeleteSong;
IF OBJECT_ID('sp_Song_Upload', 'P') IS NOT NULL DROP PROCEDURE sp_Song_Upload;
IF OBJECT_ID('sp_Song_Update', 'P') IS NOT NULL DROP PROCEDURE sp_Song_Update;
IF OBJECT_ID('sp_Song_GetAllApproved', 'P') IS NOT NULL DROP PROCEDURE sp_Song_GetAllApproved;
IF OBJECT_ID('sp_Song_GetById', 'P') IS NOT NULL DROP PROCEDURE sp_Song_GetById;
IF OBJECT_ID('sp_Song_Search', 'P') IS NOT NULL DROP PROCEDURE sp_Song_Search;
IF OBJECT_ID('sp_Song_AddCategory', 'P') IS NOT NULL DROP PROCEDURE sp_Song_AddCategory;
IF OBJECT_ID('sp_Song_RemoveCategory', 'P') IS NOT NULL DROP PROCEDURE sp_Song_RemoveCategory;
IF OBJECT_ID('sp_Song_RecordPlay', 'P') IS NOT NULL DROP PROCEDURE sp_Song_RecordPlay;
IF OBJECT_ID('sp_Song_GetTrending', 'P') IS NOT NULL DROP PROCEDURE sp_Song_GetTrending;
IF OBJECT_ID('sp_Playlist_Create', 'P') IS NOT NULL DROP PROCEDURE sp_Playlist_Create;
IF OBJECT_ID('sp_Playlist_GetByUser', 'P') IS NOT NULL DROP PROCEDURE sp_Playlist_GetByUser;
IF OBJECT_ID('sp_Playlist_AddSong', 'P') IS NOT NULL DROP PROCEDURE sp_Playlist_AddSong;
IF OBJECT_ID('sp_Playlist_RemoveSong', 'P') IS NOT NULL DROP PROCEDURE sp_Playlist_RemoveSong;
IF OBJECT_ID('sp_Playlist_GetSongs', 'P') IS NOT NULL DROP PROCEDURE sp_Playlist_GetSongs;
IF OBJECT_ID('sp_Playlist_Delete', 'P') IS NOT NULL DROP PROCEDURE sp_Playlist_Delete;
IF OBJECT_ID('sp_LikeSong', 'P') IS NOT NULL DROP PROCEDURE sp_LikeSong;
IF OBJECT_ID('sp_UnlikeSong', 'P') IS NOT NULL DROP PROCEDURE sp_UnlikeSong;
IF OBJECT_ID('sp_User_GetLikedSongs', 'P') IS NOT NULL DROP PROCEDURE sp_User_GetLikedSongs;
IF OBJECT_ID('sp_DownloadSong', 'P') IS NOT NULL DROP PROCEDURE sp_DownloadSong;
IF OBJECT_ID('sp_User_GetDownloads', 'P') IS NOT NULL DROP PROCEDURE sp_User_GetDownloads;
IF OBJECT_ID('sp_User_GetPlayHistory', 'P') IS NOT NULL DROP PROCEDURE sp_User_GetPlayHistory;
GO

IF OBJECT_ID('PlaylistSongs', 'U') IS NOT NULL DROP TABLE PlaylistSongs;
IF OBJECT_ID('LikedSongs', 'U') IS NOT NULL DROP TABLE LikedSongs;
IF OBJECT_ID('Downloads', 'U') IS NOT NULL DROP TABLE Downloads;
IF OBJECT_ID('PlayHistory', 'U') IS NOT NULL DROP TABLE PlayHistory;
IF OBJECT_ID('Playlists', 'U') IS NOT NULL DROP TABLE Playlists;
IF OBJECT_ID('SongCategories', 'U') IS NOT NULL DROP TABLE SongCategories;
IF OBJECT_ID('Songs', 'U') IS NOT NULL DROP TABLE Songs;
IF OBJECT_ID('Categories', 'U') IS NOT NULL DROP TABLE Categories;
IF OBJECT_ID('Languages', 'U') IS NOT NULL DROP TABLE Languages;
IF OBJECT_ID('Artists', 'U') IS NOT NULL DROP TABLE Artists;
IF OBJECT_ID('Users', 'U') IS NOT NULL DROP TABLE Users;
GO

CREATE TABLE Users (
    user_id INT IDENTITY(1,1) PRIMARY KEY,
    user_name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    image VARCHAR(500) NULL,
    is_premium BIT NOT NULL DEFAULT 0,
    user_type VARCHAR(20) NOT NULL CHECK (user_type IN ('User', 'Artist', 'Admin')),
    created_at DATETIME NOT NULL DEFAULT GETDATE()
);
GO

CREATE TABLE Artists (
    artist_id INT IDENTITY(1,1) PRIMARY KEY,
    user_id INT NOT NULL UNIQUE,
    stage_name VARCHAR(150) NOT NULL,
    bio VARCHAR(MAX) NULL,
    image VARCHAR(500) NULL,
    created_at DATETIME NOT NULL DEFAULT GETDATE(),
    CONSTRAINT FK_Artists_Users
        FOREIGN KEY (user_id) REFERENCES Users(user_id)
        ON DELETE CASCADE
);
GO

CREATE TABLE Languages (
    language_id INT IDENTITY(1,1) PRIMARY KEY,
    language_name VARCHAR(100) NOT NULL UNIQUE,
    created_at DATETIME NOT NULL DEFAULT GETDATE()
);
GO

CREATE TABLE Categories (
    category_id INT IDENTITY(1,1) PRIMARY KEY,
    category_name VARCHAR(100) NOT NULL UNIQUE,
    created_at DATETIME NOT NULL DEFAULT GETDATE()
);
GO

CREATE TABLE Songs (
    song_id INT IDENTITY(1,1) PRIMARY KEY,
    artist_id INT NOT NULL,
    title VARCHAR(200) NOT NULL,
    description VARCHAR(MAX) NULL,
    cover_image_url VARCHAR(1000) NULL,
    audio_url VARCHAR(1000) NOT NULL,
    duration_seconds INT NOT NULL CHECK (duration_seconds > 0),
    language_id INT NOT NULL,
    approval_status VARCHAR(20) NOT NULL DEFAULT 'Pending' CHECK (approval_status IN ('Pending', 'Approved', 'Rejected')),
    is_published BIT NOT NULL DEFAULT 0,
    total_plays BIGINT NOT NULL DEFAULT 0,
    total_likes BIGINT NOT NULL DEFAULT 0,
    total_downloads BIGINT NOT NULL DEFAULT 0,
    created_at DATETIME NOT NULL DEFAULT GETDATE(),
    updated_at DATETIME NULL,
    CONSTRAINT FK_Songs_Artists
        FOREIGN KEY (artist_id) REFERENCES Artists(artist_id)
        ON DELETE CASCADE,
    CONSTRAINT FK_Songs_Languages
        FOREIGN KEY (language_id) REFERENCES Languages(language_id)
        ON DELETE NO ACTION
);
GO

CREATE TABLE SongCategories (
    song_category_id INT IDENTITY(1,1) PRIMARY KEY,
    song_id INT NOT NULL,
    category_id INT NOT NULL,
    CONSTRAINT UQ_SongCategories UNIQUE (song_id, category_id),
    CONSTRAINT FK_SongCategories_Songs
        FOREIGN KEY (song_id) REFERENCES Songs(song_id)
        ON DELETE CASCADE,
    CONSTRAINT FK_SongCategories_Categories
        FOREIGN KEY (category_id) REFERENCES Categories(category_id)
        ON DELETE CASCADE
);
GO

CREATE TABLE Playlists (
    playlist_id INT IDENTITY(1,1) PRIMARY KEY,
    user_id INT NOT NULL,
    playlist_name VARCHAR(150) NOT NULL,
    description VARCHAR(MAX) NULL,
    cover_image_url VARCHAR(1000) NULL,
    is_public BIT NOT NULL DEFAULT 0,
    created_at DATETIME NOT NULL DEFAULT GETDATE(),
    updated_at DATETIME NULL,
    CONSTRAINT FK_Playlists_Users
        FOREIGN KEY (user_id) REFERENCES Users(user_id)
        ON DELETE CASCADE
);
GO

CREATE TABLE PlaylistSongs (
    playlist_song_id INT IDENTITY(1,1) PRIMARY KEY,
    playlist_id INT NOT NULL,
    song_id INT NOT NULL,
    added_at DATETIME NOT NULL DEFAULT GETDATE(),
    CONSTRAINT UQ_PlaylistSongs UNIQUE (playlist_id, song_id),
    CONSTRAINT FK_PlaylistSongs_Playlists
        FOREIGN KEY (playlist_id) REFERENCES Playlists(playlist_id)
        ON DELETE CASCADE,
    CONSTRAINT FK_PlaylistSongs_Songs
        FOREIGN KEY (song_id) REFERENCES Songs(song_id)
        ON DELETE NO ACTION
);
GO

CREATE TABLE LikedSongs (
    liked_song_id INT IDENTITY(1,1) PRIMARY KEY,
    user_id INT NOT NULL,
    song_id INT NOT NULL,
    liked_at DATETIME NOT NULL DEFAULT GETDATE(),
    CONSTRAINT UQ_LikedSongs UNIQUE (user_id, song_id),
    CONSTRAINT FK_LikedSongs_Users
        FOREIGN KEY (user_id) REFERENCES Users(user_id)
        ON DELETE CASCADE,
    CONSTRAINT FK_LikedSongs_Songs
        FOREIGN KEY (song_id) REFERENCES Songs(song_id)
        ON DELETE NO ACTION
);
GO

CREATE TABLE Downloads (
    download_id INT IDENTITY(1,1) PRIMARY KEY,
    user_id INT NOT NULL,
    song_id INT NOT NULL,
    downloaded_at DATETIME NOT NULL DEFAULT GETDATE(),
    CONSTRAINT FK_Downloads_Users
        FOREIGN KEY (user_id) REFERENCES Users(user_id)
        ON DELETE CASCADE,
    CONSTRAINT FK_Downloads_Songs
        FOREIGN KEY (song_id) REFERENCES Songs(song_id)
        ON DELETE NO ACTION
);
GO

CREATE TABLE PlayHistory (
    play_history_id INT IDENTITY(1,1) PRIMARY KEY,
    user_id INT NOT NULL,
    song_id INT NOT NULL,
    played_at DATETIME NOT NULL DEFAULT GETDATE(),
    CONSTRAINT FK_PlayHistory_Users
        FOREIGN KEY (user_id) REFERENCES Users(user_id)
        ON DELETE CASCADE,
    CONSTRAINT FK_PlayHistory_Songs
        FOREIGN KEY (song_id) REFERENCES Songs(song_id)
        ON DELETE NO ACTION
);
GO

CREATE INDEX IX_Songs_ArtistId ON Songs(artist_id);
CREATE INDEX IX_Songs_LanguageId ON Songs(language_id);
CREATE INDEX IX_Songs_ApprovalStatus ON Songs(approval_status);
CREATE INDEX IX_SongCategories_SongId ON SongCategories(song_id);
CREATE INDEX IX_SongCategories_CategoryId ON SongCategories(category_id);
CREATE INDEX IX_Playlists_UserId ON Playlists(user_id);
CREATE INDEX IX_PlaylistSongs_PlaylistId ON PlaylistSongs(playlist_id);
CREATE INDEX IX_PlaylistSongs_SongId ON PlaylistSongs(song_id);
CREATE INDEX IX_LikedSongs_UserId ON LikedSongs(user_id);
CREATE INDEX IX_LikedSongs_SongId ON LikedSongs(song_id);
CREATE INDEX IX_Downloads_UserId ON Downloads(user_id);
CREATE INDEX IX_Downloads_SongId ON Downloads(song_id);
CREATE INDEX IX_PlayHistory_UserId ON PlayHistory(user_id);
CREATE INDEX IX_PlayHistory_SongId ON PlayHistory(song_id);
GO

INSERT INTO Languages (language_name)
SELECT 'English' WHERE NOT EXISTS (SELECT 1 FROM Languages WHERE language_name = 'English');
INSERT INTO Languages (language_name)
SELECT 'Hindi' WHERE NOT EXISTS (SELECT 1 FROM Languages WHERE language_name = 'Hindi');
INSERT INTO Languages (language_name)
SELECT 'Telugu' WHERE NOT EXISTS (SELECT 1 FROM Languages WHERE language_name = 'Telugu');
INSERT INTO Languages (language_name)
SELECT 'Tamil' WHERE NOT EXISTS (SELECT 1 FROM Languages WHERE language_name = 'Tamil');
INSERT INTO Languages (language_name)
SELECT 'Kannada' WHERE NOT EXISTS (SELECT 1 FROM Languages WHERE language_name = 'Kannada');

INSERT INTO Categories (category_name)
SELECT 'Melody' WHERE NOT EXISTS (SELECT 1 FROM Categories WHERE category_name = 'Melody');
INSERT INTO Categories (category_name)
SELECT 'Pop' WHERE NOT EXISTS (SELECT 1 FROM Categories WHERE category_name = 'Pop');
INSERT INTO Categories (category_name)
SELECT 'Rock' WHERE NOT EXISTS (SELECT 1 FROM Categories WHERE category_name = 'Rock');
INSERT INTO Categories (category_name)
SELECT 'Hip Hop' WHERE NOT EXISTS (SELECT 1 FROM Categories WHERE category_name = 'Hip Hop');
INSERT INTO Categories (category_name)
SELECT 'Lo-fi' WHERE NOT EXISTS (SELECT 1 FROM Categories WHERE category_name = 'Lo-fi');
INSERT INTO Categories (category_name)
SELECT 'Romantic' WHERE NOT EXISTS (SELECT 1 FROM Categories WHERE category_name = 'Romantic');
GO

CREATE PROCEDURE sp_Auth_RegisterUser
    @user_name VARCHAR(100),
    @email VARCHAR(150),
    @password_hash VARCHAR(255),
    @image VARCHAR(500) = NULL,
    @user_type VARCHAR(20) = 'User'
AS
BEGIN
    SET NOCOUNT ON;

    IF EXISTS (SELECT 1 FROM Users WHERE email = @email)
    BEGIN
        RAISERROR('Email already exists.', 16, 1);
        RETURN;
    END

    IF @user_type NOT IN ('User', 'Artist', 'Admin')
    BEGIN
        RAISERROR('Invalid user type.', 16, 1);
        RETURN;
    END

    INSERT INTO Users (user_name, email, password_hash, image, user_type)
    VALUES (@user_name, @email, @password_hash, @image, @user_type);

    SELECT * FROM Users WHERE user_id = SCOPE_IDENTITY();
END
GO

CREATE PROCEDURE sp_Auth_Login
    @email VARCHAR(150)
AS
BEGIN
    SET NOCOUNT ON;

    SELECT user_id, user_name, email, password_hash, image, is_premium, user_type, created_at
    FROM Users
    WHERE email = @email;
END
GO

CREATE PROCEDURE sp_User_GetProfile
    @user_id INT
AS
BEGIN
    SET NOCOUNT ON;

    SELECT 
        u.user_id,
        u.user_name,
        u.email,
        u.image,
        u.is_premium,
        u.user_type,
        u.created_at,
        a.artist_id,
        a.stage_name,
        a.bio AS artist_bio,
        a.image AS artist_image
    FROM Users u
    LEFT JOIN Artists a ON u.user_id = a.user_id
    WHERE u.user_id = @user_id;
END
GO

CREATE PROCEDURE sp_Admin_AddLanguage
    @language_name VARCHAR(100)
AS
BEGIN
    SET NOCOUNT ON;

    IF EXISTS (SELECT 1 FROM Languages WHERE language_name = @language_name)
    BEGIN
        RAISERROR('Language already exists.', 16, 1);
        RETURN;
    END

    INSERT INTO Languages (language_name)
    VALUES (@language_name);

    SELECT * FROM Languages WHERE language_id = SCOPE_IDENTITY();
END
GO

CREATE PROCEDURE sp_Admin_AddCategory
    @category_name VARCHAR(100)
AS
BEGIN
    SET NOCOUNT ON;

    IF EXISTS (SELECT 1 FROM Categories WHERE category_name = @category_name)
    BEGIN
        RAISERROR('Category already exists.', 16, 1);
        RETURN;
    END

    INSERT INTO Categories (category_name)
    VALUES (@category_name);

    SELECT * FROM Categories WHERE category_id = SCOPE_IDENTITY();
END
GO

CREATE PROCEDURE sp_Admin_GetPendingSongs
AS
BEGIN
    SET NOCOUNT ON;

    SELECT 
        s.song_id,
        s.title,
        s.description,
        s.cover_image_url,
        s.audio_url,
        s.duration_seconds,
        s.approval_status,
        s.is_published,
        s.created_at,
        a.artist_id,
        a.stage_name,
        l.language_name
    FROM Songs s
    INNER JOIN Artists a ON s.artist_id = a.artist_id
    INNER JOIN Languages l ON s.language_id = l.language_id
    WHERE s.approval_status = 'Pending'
    ORDER BY s.created_at DESC;
END
GO

CREATE PROCEDURE sp_Admin_ApproveSong
    @song_id INT
AS
BEGIN
    SET NOCOUNT ON;

    UPDATE Songs
    SET 
        approval_status = 'Approved',
        is_published = 1,
        updated_at = GETDATE()
    WHERE song_id = @song_id;

    SELECT * FROM Songs WHERE song_id = @song_id;
END
GO

CREATE PROCEDURE sp_Admin_RejectSong
    @song_id INT
AS
BEGIN
    SET NOCOUNT ON;

    UPDATE Songs
    SET 
        approval_status = 'Rejected',
        is_published = 0,
        updated_at = GETDATE()
    WHERE song_id = @song_id;

    SELECT * FROM Songs WHERE song_id = @song_id;
END
GO

CREATE PROCEDURE sp_Admin_GetDashboardCounts
AS
BEGIN
    SET NOCOUNT ON;

    SELECT
        (SELECT COUNT(*) FROM Users) AS total_users,
        (SELECT COUNT(*) FROM Users WHERE user_type = 'Artist') AS total_artists,
        (SELECT COUNT(*) FROM Songs) AS total_songs,
        (SELECT COUNT(*) FROM Songs WHERE approval_status = 'Pending') AS pending_songs,
        (SELECT COUNT(*) FROM Songs WHERE approval_status = 'Approved') AS approved_songs,
        (SELECT COUNT(*) FROM Playlists) AS total_playlists,
        (SELECT COUNT(*) FROM Downloads) AS total_downloads;
END
GO

CREATE PROCEDURE sp_Artist_CreateProfile
    @user_id INT,
    @stage_name VARCHAR(150),
    @bio VARCHAR(MAX) = NULL,
    @image VARCHAR(500) = NULL
AS
BEGIN
    SET NOCOUNT ON;

    IF EXISTS (SELECT 1 FROM Artists WHERE user_id = @user_id)
    BEGIN
        RAISERROR('Artist profile already exists for this user.', 16, 1);
        RETURN;
    END

    INSERT INTO Artists (user_id, stage_name, bio, image)
    VALUES (@user_id, @stage_name, @bio, @image);

    UPDATE Users
    SET user_type = 'Artist'
    WHERE user_id = @user_id;

    SELECT * FROM Artists WHERE artist_id = SCOPE_IDENTITY();
END
GO

CREATE PROCEDURE sp_Artist_GetMySongs
    @artist_id INT
AS
BEGIN
    SET NOCOUNT ON;

    SELECT 
        s.song_id,
        s.title,
        s.description,
        s.cover_image_url,
        s.audio_url,
        s.duration_seconds,
        s.approval_status,
        s.is_published,
        s.total_plays,
        s.total_likes,
        s.total_downloads,
        s.created_at,
        l.language_name
    FROM Songs s
    INNER JOIN Languages l ON s.language_id = l.language_id
    WHERE s.artist_id = @artist_id
    ORDER BY s.created_at DESC;
END
GO

CREATE PROCEDURE sp_Artist_DeleteSong
    @song_id INT,
    @artist_id INT
AS
BEGIN
    SET NOCOUNT ON;

    IF NOT EXISTS (SELECT 1 FROM Songs WHERE song_id = @song_id AND artist_id = @artist_id)
    BEGIN
        RAISERROR('Song not found for this artist.', 16, 1);
        RETURN;
    END

    DELETE FROM PlaylistSongs WHERE song_id = @song_id;
    DELETE FROM LikedSongs WHERE song_id = @song_id;
    DELETE FROM Downloads WHERE song_id = @song_id;
    DELETE FROM PlayHistory WHERE song_id = @song_id;
    DELETE FROM SongCategories WHERE song_id = @song_id;
    DELETE FROM Songs WHERE song_id = @song_id AND artist_id = @artist_id;

    SELECT 'Song deleted successfully.' AS message;
END
GO

CREATE PROCEDURE sp_Song_Upload
    @artist_id INT,
    @title VARCHAR(200),
    @description VARCHAR(MAX) = NULL,
    @cover_image_url VARCHAR(1000) = NULL,
    @audio_url VARCHAR(1000),
    @duration_seconds INT,
    @language_id INT
AS
BEGIN
    SET NOCOUNT ON;

    INSERT INTO Songs (
        artist_id, title, description, cover_image_url, audio_url,
        duration_seconds, language_id, approval_status, is_published
    )
    VALUES (
        @artist_id, @title, @description, @cover_image_url, @audio_url,
        @duration_seconds, @language_id, 'Pending', 0
    );

    SELECT * FROM Songs WHERE song_id = SCOPE_IDENTITY();
END
GO

CREATE PROCEDURE sp_Song_Update
    @song_id INT,
    @artist_id INT,
    @title VARCHAR(200),
    @description VARCHAR(MAX) = NULL,
    @cover_image_url VARCHAR(1000) = NULL,
    @audio_url VARCHAR(1000),
    @duration_seconds INT,
    @language_id INT
AS
BEGIN
    SET NOCOUNT ON;

    UPDATE Songs
    SET
        title = @title,
        description = @description,
        cover_image_url = @cover_image_url,
        audio_url = @audio_url,
        duration_seconds = @duration_seconds,
        language_id = @language_id,
        approval_status = 'Pending',
        is_published = 0,
        updated_at = GETDATE()
    WHERE song_id = @song_id
      AND artist_id = @artist_id;

    SELECT * FROM Songs WHERE song_id = @song_id;
END
GO

CREATE PROCEDURE sp_Song_GetAllApproved
AS
BEGIN
    SET NOCOUNT ON;

    SELECT
        s.song_id,
        s.title,
        s.description,
        s.cover_image_url,
        s.audio_url,
        s.duration_seconds,
        s.total_plays,
        s.total_likes,
        s.total_downloads,
        s.created_at,
        a.artist_id,
        a.stage_name,
        l.language_id,
        l.language_name
    FROM Songs s
    INNER JOIN Artists a ON s.artist_id = a.artist_id
    INNER JOIN Languages l ON s.language_id = l.language_id
    WHERE s.approval_status = 'Approved'
      AND s.is_published = 1
    ORDER BY s.created_at DESC;
END
GO

CREATE PROCEDURE sp_Song_GetById
    @song_id INT
AS
BEGIN
    SET NOCOUNT ON;

    SELECT
        s.song_id,
        s.title,
        s.description,
        s.cover_image_url,
        s.audio_url,
        s.duration_seconds,
        s.approval_status,
        s.is_published,
        s.total_plays,
        s.total_likes,
        s.total_downloads,
        s.created_at,
        s.updated_at,
        a.artist_id,
        a.stage_name,
        l.language_id,
        l.language_name
    FROM Songs s
    INNER JOIN Artists a ON s.artist_id = a.artist_id
    INNER JOIN Languages l ON s.language_id = l.language_id
    WHERE s.song_id = @song_id;

    SELECT c.category_id, c.category_name
    FROM SongCategories sc
    INNER JOIN Categories c ON sc.category_id = c.category_id
    WHERE sc.song_id = @song_id;
END
GO

CREATE PROCEDURE sp_Song_Search
    @keyword VARCHAR(200)
AS
BEGIN
    SET NOCOUNT ON;

    SELECT
        s.song_id,
        s.title,
        s.description,
        s.cover_image_url,
        s.audio_url,
        a.stage_name,
        l.language_name
    FROM Songs s
    INNER JOIN Artists a ON s.artist_id = a.artist_id
    INNER JOIN Languages l ON s.language_id = l.language_id
    WHERE s.approval_status = 'Approved'
      AND s.is_published = 1
      AND (
            s.title LIKE '%' + @keyword + '%'
         OR a.stage_name LIKE '%' + @keyword + '%'
         OR l.language_name LIKE '%' + @keyword + '%'
         OR s.description LIKE '%' + @keyword + '%'
      )
    ORDER BY s.created_at DESC;
END
GO

CREATE PROCEDURE sp_Song_AddCategory
    @song_id INT,
    @category_id INT
AS
BEGIN
    SET NOCOUNT ON;

    IF NOT EXISTS (
        SELECT 1 FROM SongCategories WHERE song_id = @song_id AND category_id = @category_id
    )
    BEGIN
        INSERT INTO SongCategories (song_id, category_id)
        VALUES (@song_id, @category_id);
    END

    SELECT * FROM SongCategories WHERE song_id = @song_id AND category_id = @category_id;
END
GO

CREATE PROCEDURE sp_Song_RemoveCategory
    @song_id INT,
    @category_id INT
AS
BEGIN
    SET NOCOUNT ON;

    DELETE FROM SongCategories
    WHERE song_id = @song_id AND category_id = @category_id;

    SELECT 'Category removed from song.' AS message;
END
GO

CREATE PROCEDURE sp_Song_RecordPlay
    @user_id INT,
    @song_id INT
AS
BEGIN
    SET NOCOUNT ON;

    INSERT INTO PlayHistory (user_id, song_id)
    VALUES (@user_id, @song_id);

    UPDATE Songs
    SET total_plays = total_plays + 1
    WHERE song_id = @song_id;

    SELECT 'Play recorded successfully.' AS message;
END
GO

CREATE PROCEDURE sp_Song_GetTrending
AS
BEGIN
    SET NOCOUNT ON;

    SELECT TOP 10
        s.song_id,
        s.title,
        s.cover_image_url,
        s.audio_url,
        s.total_plays,
        s.total_likes,
        s.total_downloads,
        a.stage_name,
        l.language_name
    FROM Songs s
    INNER JOIN Artists a ON s.artist_id = a.artist_id
    INNER JOIN Languages l ON s.language_id = l.language_id
    WHERE s.approval_status = 'Approved'
      AND s.is_published = 1
    ORDER BY s.total_plays DESC, s.total_likes DESC, s.created_at DESC;
END
GO

CREATE PROCEDURE sp_Playlist_Create
    @user_id INT,
    @playlist_name VARCHAR(150),
    @description VARCHAR(MAX) = NULL,
    @cover_image_url VARCHAR(1000) = NULL,
    @is_public BIT = 0
AS
BEGIN
    SET NOCOUNT ON;

    INSERT INTO Playlists (user_id, playlist_name, description, cover_image_url, is_public)
    VALUES (@user_id, @playlist_name, @description, @cover_image_url, @is_public);

    SELECT * FROM Playlists WHERE playlist_id = SCOPE_IDENTITY();
END
GO

CREATE PROCEDURE sp_Playlist_GetByUser
    @user_id INT
AS
BEGIN
    SET NOCOUNT ON;

    SELECT *
    FROM Playlists
    WHERE user_id = @user_id
    ORDER BY created_at DESC;
END
GO

CREATE PROCEDURE sp_Playlist_AddSong
    @playlist_id INT,
    @song_id INT
AS
BEGIN
    SET NOCOUNT ON;

    IF NOT EXISTS (
        SELECT 1 FROM PlaylistSongs WHERE playlist_id = @playlist_id AND song_id = @song_id
    )
    BEGIN
        INSERT INTO PlaylistSongs (playlist_id, song_id)
        VALUES (@playlist_id, @song_id);
    END

    SELECT 'Song added to playlist.' AS message;
END
GO

CREATE PROCEDURE sp_Playlist_RemoveSong
    @playlist_id INT,
    @song_id INT
AS
BEGIN
    SET NOCOUNT ON;

    DELETE FROM PlaylistSongs
    WHERE playlist_id = @playlist_id AND song_id = @song_id;

    SELECT 'Song removed from playlist.' AS message;
END
GO

CREATE PROCEDURE sp_Playlist_GetSongs
    @playlist_id INT
AS
BEGIN
    SET NOCOUNT ON;

    SELECT
        p.playlist_id,
        p.playlist_name,
        s.song_id,
        s.title,
        s.cover_image_url,
        s.audio_url,
        s.duration_seconds,
        a.stage_name,
        l.language_name,
        ps.added_at
    FROM PlaylistSongs ps
    INNER JOIN Playlists p ON ps.playlist_id = p.playlist_id
    INNER JOIN Songs s ON ps.song_id = s.song_id
    INNER JOIN Artists a ON s.artist_id = a.artist_id
    INNER JOIN Languages l ON s.language_id = l.language_id
    WHERE ps.playlist_id = @playlist_id
      AND s.approval_status = 'Approved'
      AND s.is_published = 1
    ORDER BY ps.added_at DESC;
END
GO

CREATE PROCEDURE sp_Playlist_Delete
    @playlist_id INT,
    @user_id INT
AS
BEGIN
    SET NOCOUNT ON;

    DELETE FROM Playlists
    WHERE playlist_id = @playlist_id AND user_id = @user_id;

    SELECT 'Playlist deleted successfully.' AS message;
END
GO

CREATE PROCEDURE sp_LikeSong
    @user_id INT,
    @song_id INT
AS
BEGIN
    SET NOCOUNT ON;

    IF NOT EXISTS (SELECT 1 FROM LikedSongs WHERE user_id = @user_id AND song_id = @song_id)
    BEGIN
        INSERT INTO LikedSongs (user_id, song_id)
        VALUES (@user_id, @song_id);

        UPDATE Songs
        SET total_likes = total_likes + 1
        WHERE song_id = @song_id;
    END

    SELECT 'Song liked successfully.' AS message;
END
GO

CREATE PROCEDURE sp_UnlikeSong
    @user_id INT,
    @song_id INT
AS
BEGIN
    SET NOCOUNT ON;

    IF EXISTS (SELECT 1 FROM LikedSongs WHERE user_id = @user_id AND song_id = @song_id)
    BEGIN
        DELETE FROM LikedSongs
        WHERE user_id = @user_id AND song_id = @song_id;

        UPDATE Songs
        SET total_likes = CASE WHEN total_likes > 0 THEN total_likes - 1 ELSE 0 END
        WHERE song_id = @song_id;
    END

    SELECT 'Song unliked successfully.' AS message;
END
GO

CREATE PROCEDURE sp_User_GetLikedSongs
    @user_id INT
AS
BEGIN
    SET NOCOUNT ON;

    SELECT
        s.song_id,
        s.title,
        s.cover_image_url,
        s.audio_url,
        s.duration_seconds,
        a.stage_name,
        l.language_name,
        ls.liked_at
    FROM LikedSongs ls
    INNER JOIN Songs s ON ls.song_id = s.song_id
    INNER JOIN Artists a ON s.artist_id = a.artist_id
    INNER JOIN Languages l ON s.language_id = l.language_id
    WHERE ls.user_id = @user_id
      AND s.approval_status = 'Approved'
      AND s.is_published = 1
    ORDER BY ls.liked_at DESC;
END
GO

CREATE PROCEDURE sp_DownloadSong
    @user_id INT,
    @song_id INT
AS
BEGIN
    SET NOCOUNT ON;

    IF NOT EXISTS (SELECT 1 FROM Users WHERE user_id = @user_id AND is_premium = 1)
    BEGIN
        RAISERROR('Only premium users can download songs.', 16, 1);
        RETURN;
    END

    INSERT INTO Downloads (user_id, song_id)
    VALUES (@user_id, @song_id);

    UPDATE Songs
    SET total_downloads = total_downloads + 1
    WHERE song_id = @song_id;

    SELECT 'Song downloaded successfully.' AS message;
END
GO

CREATE PROCEDURE sp_User_GetDownloads
    @user_id INT
AS
BEGIN
    SET NOCOUNT ON;

    SELECT
        s.song_id,
        s.title,
        s.cover_image_url,
        s.audio_url,
        s.duration_seconds,
        a.stage_name,
        l.language_name,
        d.downloaded_at
    FROM Downloads d
    INNER JOIN Songs s ON d.song_id = s.song_id
    INNER JOIN Artists a ON s.artist_id = a.artist_id
    INNER JOIN Languages l ON s.language_id = l.language_id
    WHERE d.user_id = @user_id
    ORDER BY d.downloaded_at DESC;
END
GO

CREATE PROCEDURE sp_User_GetPlayHistory
    @user_id INT
AS
BEGIN
    SET NOCOUNT ON;

    SELECT
        s.song_id,
        s.title,
        s.cover_image_url,
        s.audio_url,
        s.duration_seconds,
        a.stage_name,
        l.language_name,
        ph.played_at
    FROM PlayHistory ph
    INNER JOIN Songs s ON ph.song_id = s.song_id
    INNER JOIN Artists a ON s.artist_id = a.artist_id
    INNER JOIN Languages l ON s.language_id = l.language_id
    WHERE ph.user_id = @user_id
    ORDER BY ph.played_at DESC;
END
GO

IF COL_LENGTH('Users', 'premium_expiry') IS NULL
BEGIN
    ALTER TABLE Users
    ADD premium_expiry DATETIME NULL;
END
GO

IF OBJECT_ID('sp_User_ActivatePremium', 'P') IS NOT NULL
    DROP PROCEDURE sp_User_ActivatePremium;
GO

CREATE PROCEDURE sp_User_ActivatePremium
    @user_id INT,
    @plan_days INT
AS
BEGIN
    SET NOCOUNT ON;

    DECLARE @current_expiry DATETIME;

    -- Get existing expiry
    SELECT @current_expiry = premium_expiry
    FROM Users
    WHERE user_id = @user_id;

    -- If already premium and not expired → extend
    IF @current_expiry IS NOT NULL AND @current_expiry > GETDATE()
    BEGIN
        UPDATE Users
        SET 
            is_premium = 1,
            premium_expiry = DATEADD(DAY, @plan_days, @current_expiry)
        WHERE user_id = @user_id;
    END
    ELSE
    BEGIN
        -- New premium or expired → start fresh
        UPDATE Users
        SET 
            is_premium = 1,
            premium_expiry = DATEADD(DAY, @plan_days, GETDATE())
        WHERE user_id = @user_id;
    END

    -- Return updated user
    SELECT 
        user_id,
        is_premium,
        premium_expiry
    FROM Users
    WHERE user_id = @user_id;
END
GO