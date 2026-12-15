import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent, 
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

const AuthForm = ({ isRegister = false, user, handleChange, handleSubmit, loading=false }) => {
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>
          {isRegister ? 'Create an account' : 'Login to your account'}
        </CardTitle>
        <CardDescription>
          {isRegister
            ? 'Enter your details to create an account'
            : 'Enter your email and password to login'}
        </CardDescription>
      </CardHeader>

      <form onSubmit={(e) => handleSubmit(e, isRegister ? 'register' : 'login')}>
        <CardContent>
          <div className="flex flex-col gap-4">

            {isRegister && (
              <div className="grid gap-2">
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  name="name"
                  value={user.name || ''}
                  onChange={handleChange}
                  placeholder="Your name"
                  required
                />
              </div>
            )}

            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                value={user.email || ''}
                onChange={handleChange}
                placeholder="m@example.com"
                required
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                name="password"
                type="password"
                value={user.password || ''}
                onChange={handleChange}
                placeholder="Enter password"
                required
              />
            </div>

          </div>
        </CardContent>

        <CardFooter className="mt-4">
          <Button type="submit" className="w-full" disabled={loading}>
            {isRegister ? 'Register' : 'Login'}
          </Button>
        </CardFooter>
      </form>
    </Card>
  )
}

export default AuthForm