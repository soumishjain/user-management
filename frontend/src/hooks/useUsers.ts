"use client";

import { useState, useEffect, useCallback } from "react";
import { userService } from "@/services/userService";
import { User, UserRequest, ApiError } from "@/types/user";
import { useDebounce } from "@/hooks/useDebounce";
import { toast } from "sonner";
import axios from "axios";

export function useUsers() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const [size, setSize] = useState(10);
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");

  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);

  const debouncedSearch = useDebounce(search, 500);

  const getErrorMessage = (err: unknown): string => {
    if (axios.isAxiosError<ApiError>(err)) {
      return err.response?.data?.message || "Request failed";
    }

    return "Something went wrong";
  };

  const fetchUsers = useCallback(async (signal?: AbortSignal) => {
    try {
      setLoading(true);
      setError(null);

      const data = await userService.getAllUsers({
        search: debouncedSearch,
        page,
        size,
        sortDir,
      });

      if (signal?.aborted) return;

      setUsers(data.content);
      setTotalPages(data.totalPages);
      setTotalElements(data.totalElements);

    } catch (err) {
      if (signal?.aborted) return;
      setError(getErrorMessage(err));

    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, [debouncedSearch, page, size, sortDir]);

  useEffect(() => {
  const controller = new AbortController();

  const timer = setTimeout(() => {
    void fetchUsers(controller.signal);
  }, 0);

  return () => {
    clearTimeout(timer);
    controller.abort();
  };
}, [fetchUsers]);

  const createUser = async (data: UserRequest) => {
    try {
      setSubmitting(true);

      await userService.createUser(data);

      toast.success("User created successfully");

      await fetchUsers();

      return true;

    } catch (err) {
      toast.error(getErrorMessage(err));
      return false;

    } finally {
      setSubmitting(false);
    }
  };

  const updateUser = async (id: number, data: UserRequest) => {
    try {
      setSubmitting(true);

      await userService.updateUser(id, data);

      toast.success("User updated successfully");

      await fetchUsers();

      return true;

    } catch (err) {
      toast.error(getErrorMessage(err));
      return false;

    } finally {
      setSubmitting(false);
    }
  };

  const deleteUser = async (id: number) => {
    try {
      setSubmitting(true);

      await userService.deleteUser(id);

      toast.success("User deleted successfully");

      if (users.length === 1 && page > 0) {
        setPage((prev) => prev - 1);
      } else {
        await fetchUsers();
      }

      return true;

    } catch (err) {
      toast.error(getErrorMessage(err));
      return false;

    } finally {
      setSubmitting(false);
    }
  };

  const handleSearch = (value: string) => {
    setSearch(value);
    setPage(0);
  };

  const handleSort = (value: "asc" | "desc") => {
    setSortDir(value);
    setPage(0);
  };

  const handleSize = (value: number) => {
    setSize(value);
    setPage(0);
  };

  return {
    users,
    loading,
    submitting,
    error,
    search,
    page,
    size,
    sortDir,
    totalPages,
    totalElements,
    setPage,
    handleSearch,
    handleSort,
    handleSize,
    fetchUsers,
    createUser,
    updateUser,
    deleteUser,
  };
}