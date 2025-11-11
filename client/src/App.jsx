import { useState } from "react";

export default function Register() {
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:3000/data", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email: login, password })
      });

      if (res.ok) {
        setMessage("Data sent successfully!");
        setLogin("");
        setPassword("");
      } else {
        setMessage("Failed to send data");
      }
    } catch (err) {
      console.log(err);
      setMessage("Error sending data");
    }
  };

  return (
    <>
      <style>{`
        body {
            font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
            background: linear-gradient(45deg, #f58529, #dd2a7b, #8134af, #515bd4);
            background-size: 400% 400%;
            animation: gradient 10s ease infinite;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            margin: 0;
        }

        @keyframes gradient {
            0% {background-position: 0% 50%;}
            50% {background-position: 100% 50%;}
            100% {background-position: 0% 50%;}
        }

        .box {
            background: linear-gradient(135deg, #b993d6, #8ca6db);
            border: none;
            border-radius: 15px;
            padding: 40px 30px;
            width: 360px;
            max-width: 90%;
            text-align: center;
            box-shadow: 0 8px 20px rgba(0,0,0,0.2);
            color: white;
        }

        .box h1 {
            font-family: 'Billabong', cursive;
            font-size: 50px;
            color: white;
            margin-bottom: 25px;
        }

        input {
            width: 100%;
            padding: 12px;
            margin: 8px 0;
            border: none;
            border-radius: 6px;
            background-color: rgba(255, 255, 255, 0.85);
            font-size: 14px;
            color: #333;
        }

        input::placeholder {
            color: #666;
        }

        input:focus {
            outline: none;
            background-color: white;
            box-shadow: 0 0 4px rgba(255,255,255,0.6);
        }

        button {
            width: 100%;
            padding: 12px;
            background-color: #0095f6;
            border: none;
            border-radius: 6px;
            color: white;
            font-weight: bold;
            font-size: 15px;
            cursor: pointer;
            margin-top: 10px;
            transition: background-color 0.3s ease;
        }

        button:hover {
            background-color: #0078d4;
        }

        .divider {
            display: flex;
            align-items: center;
            text-align: center;
            margin: 20px 0;
            color: rgba(255,255,255,0.8);
            font-size: 13px;
        }

        .divider::before,
        .divider::after {
            content: '';
            flex: 1;
            border-bottom: 1px solid rgba(255,255,255,0.5);
        }

        .divider:not(:empty)::before {
            margin-right: .75em;
        }

        .divider:not(:empty)::after {
            margin-left: .75em;
        }

        .bottom-box {
            margin-top: 20px;
            border: 1px solid rgba(255,255,255,0.5);
            border-radius: 10px;
            padding: 15px;
            background-color: rgba(255,255,255,0.15);
            font-size: 14px;
            color: white;
        }

        .bottom-box a {
            color: #ffd2ff;
            text-decoration: none;
            font-weight: 600;
        }

        .bottom-box a:hover {
            text-decoration: underline;
        }

        @media (max-width: 480px) {
            .box {
                padding: 30px 20px;
            }

            .box h1 {
                font-size: 40px;
            }

            input {
                padding: 10px;
                font-size: 13px;
            }

            button {
                padding: 10px;
                font-size: 14px;
            }
        }

        @media (max-width: 320px) {
            .box h1 {
                font-size: 35px;
            }

            input {
                padding: 8px;
                font-size: 12px;
            }

            button {
                padding: 8px;
                font-size: 13px;
            }
        }
      `}</style>

      <div>
        <div className="box">
          <h1>CodeNest</h1>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              value={login}
              onChange={(e) => setLogin(e.target.value)}
              placeholder="Enter your email"
              required
            />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
            <button type="submit">log in</button>
          </form>

          {message && <p>{message}</p>}

          <div className="divider">or</div>
          <button style={{ backgroundColor: "#385185" }}>Log in with Facebook</button>
        </div>
      </div>
    </>
  );
}
