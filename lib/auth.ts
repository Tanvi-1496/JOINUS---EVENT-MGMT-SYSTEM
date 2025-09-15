import type { User, UserRole, UserStatus } from "@/types"

// Mock users database
const mockUsers: User[] = [
  {
    id: "admin-1",
    name: "Admin User",
    email: "admin@joinus.com",
    role: "ADMIN",
    status: "APPROVED",
    college: "JoinUs Platform",
    department: "Administration",
    year: "Staff",
    phone: "+1234567890",
    avatar: "/placeholder.svg?height=40&width=40",
    createdAt: new Date("2024-01-01"),
    updatedAt: new Date("2024-01-01"),
    approvedAt: new Date("2024-01-01"),
    approvedBy: "System",
  },
  {
    id: "organizer-1",
    name: "Sarah Johnson",
    email: "sarah@organizer.edu",
    role: "ORGANIZER",
    status: "APPROVED",
    college: "Tech University",
    department: "Computer Science",
    year: "Faculty",
    phone: "+1234567891",
    avatar: "/placeholder.svg?height=40&width=40",
    createdAt: new Date("2024-01-02"),
    updatedAt: new Date("2024-01-02"),
    approvedAt: new Date("2024-01-02"),
    approvedBy: "Admin User",
  },
  {
    id: "user-1",
    name: "John Smith",
    email: "john@student.edu",
    role: "USER",
    status: "APPROVED",
    college: "Tech University",
    department: "Computer Science",
    year: "3rd Year",
    phone: "+1234567892",
    avatar: "/placeholder.svg?height=40&width=40",
    createdAt: new Date("2024-01-03"),
    updatedAt: new Date("2024-01-03"),
    approvedAt: new Date("2024-01-03"),
    approvedBy: "Admin User",
  },
  {
    id: "user-2",
    name: "Emily Davis",
    email: "emily@student.edu",
    role: "USER",
    status: "PENDING",
    college: "Tech University",
    department: "Electrical Engineering",
    year: "2nd Year",
    phone: "+1234567893",
    avatar: "/placeholder.svg?height=40&width=40",
    createdAt: new Date("2024-01-04"),
    updatedAt: new Date("2024-01-04"),
  },
  {
    id: "user-3",
    name: "Michael Brown",
    email: "michael@student.edu",
    role: "USER",
    status: "REJECTED",
    college: "Tech University",
    department: "Mechanical Engineering",
    year: "1st Year",
    phone: "+1234567894",
    avatar: "/placeholder.svg?height=40&width=40",
    createdAt: new Date("2024-01-05"),
    updatedAt: new Date("2024-01-05"),
    rejectionReason: "Incomplete profile information",
  },
]

// Mock passwords (in real app, these would be hashed)
const mockPasswords: Record<string, string> = {
  "admin@joinus.com": "admin123",
  "sarah@organizer.edu": "organizer123",
  "john@student.edu": "student123",
  "emily@student.edu": "student123",
  "michael@student.edu": "student123",
}

class AuthService {
  private users: User[] = [...mockUsers]
  private currentUser: User | null = null

  // Get all users (admin only)
  getAllUsers(): User[] {
    return this.users
  }

  // Login function
  async login(email: string, password: string): Promise<{ success: boolean; user?: User; error?: string }> {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const user = this.users.find((u) => u.email === email)

    if (!user) {
      return { success: false, error: "User not found" }
    }

    // For demo purposes, accept any password for existing users
    // In production, you would verify the actual password
    if (user.status !== "APPROVED") {
      return { success: false, error: `Account is ${user.status.toLowerCase()}. Please contact admin.` }
    }

    this.currentUser = user
    if (typeof window !== "undefined") {
      localStorage.setItem("currentUser", JSON.stringify(user))
    }
    return { success: true, user }
  }

  // Signup function
  async signup(userData: {
    name: string
    email: string
    password: string
    role: UserRole
    college?: string
    department?: string
    year?: string
    phone?: string
  }): Promise<{ success: boolean; user?: User; error?: string }> {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Check if user already exists
    const existingUser = this.users.find((u) => u.email === userData.email)
    if (existingUser) {
      return { success: false, error: "User already exists" }
    }

    // Create new user
    const newUser: User = {
      id: `user-${Date.now()}`,
      name: userData.name,
      email: userData.email,
      role: userData.role,
      status: userData.role === "ADMIN" ? "APPROVED" : "PENDING", // New users need approval except admins
      college: userData.college,
      department: userData.department,
      year: userData.year,
      phone: userData.phone,
      avatar: "/placeholder.svg?height=40&width=40",
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    // Add to mock database
    this.users.push(newUser)
    mockPasswords[userData.email] = userData.password

    // Auto-approve admin accounts
    if (userData.role === "ADMIN") {
      newUser.approvedAt = new Date()
      newUser.approvedBy = "System"
      this.currentUser = newUser
      if (typeof window !== "undefined") {
        localStorage.setItem("currentUser", JSON.stringify(newUser))
      }
    }

    return { success: true, user: newUser }
  }

  // Update user status (admin only)
  async updateUserStatus(
    userId: string,
    status: UserStatus,
    reason?: string,
    approvedBy?: string,
  ): Promise<User | null> {
    const userIndex = this.users.findIndex((u) => u.id === userId)
    if (userIndex === -1) return null

    const user = this.users[userIndex]
    user.status = status
    user.updatedAt = new Date()

    if (status === "APPROVED") {
      user.approvedAt = new Date()
      user.approvedBy = approvedBy
      user.rejectionReason = undefined
      user.suspensionReason = undefined
    } else if (status === "REJECTED") {
      user.rejectionReason = reason
      user.approvedAt = undefined
      user.approvedBy = undefined
      user.suspensionReason = undefined
    } else if (status === "SUSPENDED") {
      user.suspensionReason = reason
    }

    this.users[userIndex] = user
    return user
  }

  // Get current user
  getCurrentUser(): User | null {
    if (this.currentUser) return this.currentUser

    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("currentUser")
      if (stored) {
        try {
          this.currentUser = JSON.parse(stored)
          return this.currentUser
        } catch (error) {
          console.error("Error parsing stored user:", error)
          localStorage.removeItem("currentUser")
        }
      }
    }
    return null
  }

  // Logout function
  logout(): void {
    this.currentUser = null
    if (typeof window !== "undefined") {
      localStorage.removeItem("currentUser")
    }
  }

  // Check if user exists
  userExists(email: string): boolean {
    return this.users.some((u) => u.email === email)
  }

  // Get users by status
  getUsersByStatus(status: UserStatus): User[] {
    return this.users.filter((user) => user.status === status)
  }

  // Check if user is authenticated
  isAuthenticated(): boolean {
    return this.getCurrentUser() !== null
  }

  // Check if user has role
  hasRole(role: UserRole): boolean {
    const user = this.getCurrentUser()
    return user?.role === role
  }

  // Check if user is admin
  isAdmin(): boolean {
    return this.hasRole("ADMIN")
  }

  // Check if user is organizer
  isOrganizer(): boolean {
    const user = this.getCurrentUser()
    return user?.role === "ORGANIZER" || user?.role === "ADMIN"
  }
}

export const authService = new AuthService()

// Individual exports for backward compatibility and specific use cases
export const login = authService.login.bind(authService)
export const loginUser = authService.login.bind(authService) // Added this export
export const signup = authService.signup.bind(authService)
export const logout = authService.logout.bind(authService)
export const getCurrentUser = authService.getCurrentUser.bind(authService)
export const getAllUsers = authService.getAllUsers.bind(authService)
export const getUsersByStatus = authService.getUsersByStatus.bind(authService)
export const updateUserStatus = authService.updateUserStatus.bind(authService)
export const isAuthenticated = authService.isAuthenticated.bind(authService)
export const hasRole = authService.hasRole.bind(authService)
export const isAdmin = authService.isAdmin.bind(authService)
export const isOrganizer = authService.isOrganizer.bind(authService)
