"use client";

import { useState } from "react";
import { Users, RefreshCw } from "lucide-react";

import { Button } from "@/components/ui/button";
import { User } from "@/types/user";
import { UserFormValues } from "@/schemas/userSchema";
import { useUsers } from "@/hooks/useUsers";

import UserToolbar from "@/components/users/UserToolbar";
import UserTable from "@/components/users/UserTable";
import UserPagination from "@/components/users/UserPagination";
import UserTableSkeleton from "@/components/users/UserTableSkeleton";
import EmptyState from "@/components/users/EmptyState";
import UserDialog from "@/components/users/UserDialog";
import DeleteUserDialog from "@/components/users/DeleteUserDialog";

export default function Home() {
  const {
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
  } = useUsers();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [userToDelete, setUserToDelete] = useState<User | null>(null);

  // Open add user dialog
  const handleAdd = () => {
    setSelectedUser(null);
    setDialogOpen(true);
  };

  // Open edit user dialog
  const handleEdit = (user: User) => {
    setSelectedUser(user);
    setDialogOpen(true);
  };

  // Open delete confirmation dialog
  const handleDelete = (user: User) => {
    setUserToDelete(user);
    setDeleteDialogOpen(true);
  };

  // Handle both create and update
  const handleFormSubmit = async (data: UserFormValues) => {
    const success = selectedUser
      ? await updateUser(selectedUser.id, data)
      : await createUser(data);

    if (success) {
      setDialogOpen(false);
      setSelectedUser(null);
    }
  };

  // Confirm delete
  const handleConfirmDelete = async () => {
    if (!userToDelete) return;

    const success = await deleteUser(userToDelete.id);

    if (success) {
      setDeleteDialogOpen(false);
      setUserToDelete(null);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50">

      {/* Header */}
      <header className="sticky top-0 z-40 border-b bg-white shadow-sm">
        <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6">

          <div className="rounded-lg bg-primary p-2 text-primary-foreground">
            <Users className="h-5 w-5" />
          </div>

          <h1 className="text-lg font-semibold">
            User Management
          </h1>

        </div>
      </header>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl space-y-6 px-6 py-8">

        <div>
          <h2 className="text-3xl font-bold tracking-tight">
            Users
          </h2>

          <p className="mt-1 text-muted-foreground">
            Manage, search and organize your users.
          </p>
        </div>

        {/* User Table Card */}
        <div className="space-y-5 rounded-xl border bg-white p-4 shadow-sm sm:p-6">

          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">
              All Users ({totalElements})
            </h3>

            <Button
              variant="outline"
              size="icon"
              aria-label="Refresh users"
              disabled={loading || submitting}
              onClick={() => fetchUsers()}
            >
              <RefreshCw
                className={`h-4 w-4 ${
                  loading ? "animate-spin" : ""
                }`}
              />
            </Button>
          </div>

          {/* Search, Sort and Add */}
          <UserToolbar
            search={search}
            sortDir={sortDir}
            onSearch={handleSearch}
            onSort={handleSort}
            onAdd={handleAdd}
          />

          {/* Table States */}
          {loading ? (
            <UserTableSkeleton />
          ) : error ? (
            <div className="flex flex-col items-center gap-4 py-16">
              <p className="text-destructive">
                {error}
              </p>

              <Button
                variant="outline"
                onClick={() => fetchUsers()}
              >
                Try Again
              </Button>
            </div>
          ) : users.length === 0 ? (
            <EmptyState
              search={search}
              onAdd={handleAdd}
              onClearSearch={() => handleSearch("")}
            />
          ) : (
            <UserTable
              users={users}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          )}

          {/* Pagination */}
          {!loading && !error && totalElements > 0 && (
            <UserPagination
              page={page}
              size={size}
              totalPages={totalPages}
              totalElements={totalElements}
              onPageChange={setPage}
              onSizeChange={handleSize}
            />
          )}

        </div>
      </div>

      {/* Add/Edit User Dialog */}
      <UserDialog
        open={dialogOpen}
        user={selectedUser}
        submitting={submitting}
        onOpenChange={setDialogOpen}
        onSubmit={handleFormSubmit}
      />

      {/* Delete Confirmation Dialog */}
      <DeleteUserDialog
        open={deleteDialogOpen}
        user={userToDelete}
        submitting={submitting}
        onOpenChange={setDeleteDialogOpen}
        onConfirm={handleConfirmDelete}
      />

    </main>
  );
}