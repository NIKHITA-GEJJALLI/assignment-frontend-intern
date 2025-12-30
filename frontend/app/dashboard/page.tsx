"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  Stack,
  TextField,
} from "@mui/material";

export default function Dashboard() {
  const router = useRouter();

  const [tasks, setTasks] = useState<any[]>([]);
  const [newTask, setNewTask] = useState("");
  const [token, setToken] = useState<string | null>(null);
  const [isMounted, setIsMounted] = useState(false);

  /* ----------------------------------------------------
     STEP 1: Ensure client-side hydration is complete
  ---------------------------------------------------- */
  useEffect(() => {
    setIsMounted(true);
  }, []);

  /* ----------------------------------------------------
     STEP 2: Load token AFTER hydration (CRITICAL FIX)
  ---------------------------------------------------- */
  useEffect(() => {
    if (!isMounted) return;

    const storedToken = localStorage.getItem("token");

    if (!storedToken) {
      router.push("/login");
    } else {
      setToken(storedToken);
    }
  }, [isMounted, router]);

  /* ----------------------------------------------------
     STEP 3: Fetch tasks (only when token exists)
  ---------------------------------------------------- */
  const fetchTasks = async () => {
    if (!token) return;

    const res = await fetch("http://localhost:5000/api/tasks", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await res.json();
    setTasks(data);
  };

  /* ----------------------------------------------------
     STEP 4: Add new task
  ---------------------------------------------------- */
  const addTask = async () => {
    if (!newTask.trim() || !token) return;

    await fetch("http://localhost:5000/api/tasks", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ title: newTask }),
    });

    setNewTask("");
    fetchTasks();
  };

  /* ----------------------------------------------------
     STEP 5: Toggle task completion
  ---------------------------------------------------- */
  const toggleTask = async (id: string) => {
    if (!token) return;

    await fetch(`http://localhost:5000/api/tasks/${id}`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    fetchTasks();
  };

  /* ----------------------------------------------------
     STEP 6: Logout
  ---------------------------------------------------- */
  const logout = () => {
    localStorage.removeItem("token");
    router.push("/login");
  };

  /* ----------------------------------------------------
     STEP 7: Load tasks when token is ready
  ---------------------------------------------------- */
  useEffect(() => {
    if (token) {
      fetchTasks();
    }
  }, [token]);

  /* ----------------------------------------------------
     UI
  ---------------------------------------------------- */
  return (
    <Box p={4}>
      {/* HEADER */}
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        mb={3}
      >
        <Typography variant="h4" fontWeight="bold">
          Dashboard
        </Typography>

        <Button variant="outlined" color="error" onClick={logout}>
          Logout
        </Button>
      </Stack>

      {/* ADD TASK */}
      <Stack direction="row" spacing={2} mb={4}>
        <TextField
          fullWidth
          label="Add new task"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
        />
        <Button variant="contained" onClick={addTask}>
          Add
        </Button>
      </Stack>

      {/* TASK LIST */}
      {tasks.length === 0 && (
        <Typography color="text.secondary">
          No tasks yet. Add one above 
        </Typography>
      )}

      <Stack spacing={2}>
        {tasks.map((task) => (
          <Card key={task._id}>
            <CardContent
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Box>
                <Typography
                  variant="h6"
                  sx={{
                    textDecoration: task.completed
                      ? "line-through"
                      : "none",
                  }}
                >
                  {task.title}
                </Typography>

                <Typography
                  color={task.completed ? "success.main" : "warning.main"}
                >
                  {task.completed ? "Completed" : "Pending"}
                </Typography>
              </Box>

              <Button
                variant="outlined"
                onClick={() => toggleTask(task._id)}
              >
                {task.completed ? "Mark Pending" : "Mark Complete"}
              </Button>
            </CardContent>
          </Card>
        ))}
      </Stack>
    </Box>
  );
}
