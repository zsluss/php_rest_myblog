<?php 
  // Headers
  header('Access-Control-Allow-Origin: *');
  header('Content-Type: application/json');
  header('Access-Control-Allow-Methods: POST');
  header('Access-Control-Allow-Headers: Access-Control-Allow-Headers,Content-Type,Access-Control-Allow-Methods, Authorization, X-Requested-With');

  include_once '../../config/Database.php';
  include_once '../../models/Post.php';

  try {
    // Instantiate DB & connect
    $database = new Database();
    $db = $database->connect();

    // Check if connection failed
    if (!$db) {
      http_response_code(500);
      echo json_encode(array('message' => 'Database connection failed'));
      exit;
    }

    // Instantiate blog post object
    $post = new Post($db);

    // Get raw posted data
    $input = file_get_contents("php://input");
    $data = json_decode($input);

    // Check if data was received
    if (!$data) {
      http_response_code(400);
      echo json_encode(array('message' => 'No data received. Input: ' . $input));
      exit;
    }

    $post->title = $data->title ?? '';
    $post->body = $data->body ?? '';
    $post->author = $data->author ?? '';
    $post->category_id = $data->category_id ?? '';

    // Create post
    if($post->create()) {
      http_response_code(201);
      echo json_encode(array('message' => 'Post Created'));
    } else {
      http_response_code(400);
      echo json_encode(array('message' => 'Post Not Created'));
    }
  } catch(Exception $e) {
    http_response_code(500);
    echo json_encode(array('message' => 'Error: ' . $e->getMessage()));
  }

