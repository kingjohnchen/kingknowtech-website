import unittest

from fastapi.testclient import TestClient

from app.main import app


class HealthCheckTest(unittest.TestCase):
    def setUp(self):
        self.client = TestClient(app)

    def test_health_check(self):
        response = self.client.get("/health")
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json(), {"status": "ok", "database": "ok"})


if __name__ == "__main__":
    unittest.main()
