"use client";

import { useEffect, useState } from "react";
import {
    getAllUsers,
    updateUserRole,
    toggleUserBlockApi,
} from "@/lib/admin-api";
import type { AdminUser } from "@/types/admin";
import { Card, CardContent } from "@/components/ui/card";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";

export default function ManageUsersPage() {
    const [users, setUsers] = useState<AdminUser[]>([]);
    const [loading, setLoading] = useState(true);
    const [updatingId, setUpdatingId] = useState<string | null>(null);

    // সব user load করে
    const loadUsers = async () => {
        try {
            setUsers(await getAllUsers());
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadUsers();
    }, []);

    // User role update করে
    const handleRoleChange = async (
        id: string,
        role: string
    ) => {
        try {
            setUpdatingId(id);

            await updateUserRole(id, role);

            setUsers((previous) =>
                previous.map((user) =>
                    user._id === id
                        ? { ...user, role: role as AdminUser["role"] }
                        : user
                )
            );
        } catch (error) {
            alert(
                error instanceof Error
                    ? error.message
                    : "Role update failed"
            );
        } finally {
            setUpdatingId(null);
        }
    };

    // User block অথবা unblock করে
    const handleBlockToggle = async (user: AdminUser) => {
        try {
            setUpdatingId(user._id);

            const isBlocked = !user.isBlocked;

            await toggleUserBlockApi(user._id, isBlocked);

            setUsers((previous) =>
                previous.map((item) =>
                    item._id === user._id
                        ? { ...item, isBlocked }
                        : item
                )
            );
        } catch (error) {
            alert(
                error instanceof Error
                    ? error.message
                    : "Action failed"
            );
        } finally {
            setUpdatingId(null);
        }
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-[#142B50]">
                    Manage Users
                </h1>
                <p className="text-gray-500">
                    Manage user roles and account access.
                </p>
            </div>

            <Card>
                <CardContent className="p-0">
                    {loading ? (
                        <p className="p-6">Loading users...</p>
                    ) : (
                        <div className="overflow-x-auto">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Name</TableHead>
                                        <TableHead>Email</TableHead>
                                        <TableHead>Role</TableHead>
                                        <TableHead>Status</TableHead>
                                        <TableHead>Action</TableHead>
                                    </TableRow>
                                </TableHeader>

                                <TableBody>
                                    {users.map((user) => (
                                        <TableRow key={user._id}>
                                            <TableCell className="font-medium">
                                                {user.name}
                                            </TableCell>

                                            <TableCell>
                                                {user.email}
                                            </TableCell>

                                            <TableCell>
                                                <select
                                                    value={user.role}
                                                    disabled={
                                                        updatingId === user._id
                                                    }
                                                    onChange={(e) =>
                                                        handleRoleChange(
                                                            user._id,
                                                            e.target.value
                                                        )
                                                    }
                                                    className="rounded-md border bg-white px-3 py-2 text-sm"
                                                >
                                                    <option value="patient">
                                                        Patient
                                                    </option>
                                                    <option value="doctor">
                                                        Doctor
                                                    </option>
                                                    <option value="admin">
                                                        Admin
                                                    </option>
                                                </select>
                                            </TableCell>

                                            <TableCell>
                                                <span
                                                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                                                        user.isBlocked
                                                            ? "bg-red-100 text-red-700"
                                                            : "bg-green-100 text-green-700"
                                                    }`}
                                                >
                                                    {user.isBlocked
                                                        ? "Blocked"
                                                        : "Active"}
                                                </span>
                                            </TableCell>

                                            <TableCell>
                                                <Button
                                                    size="sm"
                                                    variant="outline"
                                                    disabled={
                                                        updatingId === user._id
                                                    }
                                                    onClick={() =>
                                                        handleBlockToggle(user)
                                                    }
                                                    className={
                                                        user.isBlocked
                                                            ? "border-green-600 text-green-700"
                                                            : "border-red-600 text-red-600"
                                                    }
                                                >
                                                    {updatingId === user._id
                                                        ? "Updating..."
                                                        : user.isBlocked
                                                          ? "Unblock"
                                                          : "Block"}
                                                </Button>
                                            </TableCell>
                                        </TableRow>
                                    ))}

                                    {users.length === 0 && (
                                        <TableRow>
                                            <TableCell
                                                colSpan={5}
                                                className="py-8 text-center"
                                            >
                                                No users found.
                                            </TableCell>
                                        </TableRow>
                                    )}
                                </TableBody>
                            </Table>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}