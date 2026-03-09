const API_URL = "http://localhost:8080"

export async function login(email, password) {

  const res = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      email,
      password
    })
  })

  if (!res.ok) {
    throw new Error("Login failed")
  }

  return res.json()
}

export async function getBoards(token) {

  const res = await fetch(`${API_URL}/boards`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  })

  if (res.status === 401) {
    throw new Error("Unauthorized")
  }

  if (!res.ok) {
    throw new Error("Failed to load boards")
  }

  return res.json()
}

export async function createBoard(token, name) {
  const res = await fetch(`${API_URL}/boards`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({
      name
    })
  })

  if (res.status === 401) {
    throw new Error("Unauthorized")
  }

  if (!res.ok) {
    throw new Error("Failed to create board")
  }

  return res.json()
}

export async function getLists(token, boardId) {
  const res = await fetch(`http://localhost:8080/boards/${boardId}/lists`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  })

  if (!res.ok) {
    throw new Error("Failed to load lists")
  }

  return res.json()
}

export async function createList(token, boardId, name, position) {
  const res = await fetch(`http://localhost:8080/boards/${boardId}/lists`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({
      name,
      position
    })
  })

  if (!res.ok) {
    throw new Error("Failed to create list")
  }

  return res.json()
}

export async function getTasks(token, boardId, listId) {
  const res = await fetch(`http://localhost:8080/boards/${boardId}/lists/${listId}/tasks`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  })

  if (!res.ok) {
    throw new Error("Failed to load tasks")
  }

  return res.json()
}

export async function createTask(token, boardId, listId, title, description, position) {
  const res = await fetch(`http://localhost:8080/boards/${boardId}/lists/${listId}/tasks`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({
      title,
      description,
      position
    })
  })

  if (!res.ok) {
    throw new Error("Failed to create task")
  }

  return res.json()
}

export async function deleteBoard(token, boardId) {
  const res = await fetch(`${API_URL}/boards/${boardId}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`
    }
  })

  if (res.status === 401) {
    throw new Error("Unauthorized")
  }

  if (!res.ok) {
    throw new Error("Failed to delete board")
  }
}

export async function deleteList(token, boardId, listId) {
  const res = await fetch(`${API_URL}/boards/${boardId}/lists/${listId}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`
    }
  })

  if (res.status === 401) {
    throw new Error("Unauthorized")
  }

  if (!res.ok) {
    throw new Error("Failed to delete list")
  }
}

export async function deleteTask(token, boardId, listId, taskId) {
  const res = await fetch(`${API_URL}/boards/${boardId}/lists/${listId}/tasks/${taskId}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`
    }
  })

  if (res.status === 401) {
    throw new Error("Unauthorized")
  }

  if (!res.ok) {
    throw new Error("Failed to delete task")
  }
}