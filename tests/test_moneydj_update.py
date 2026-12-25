import unittest

from scripts.update_moneydj import parse_nav_text


class MoneyDjHistoryTest(unittest.TestCase):
    def test_parse_nav_text_includes_all_recent_nav_rows(self):
        text = """
三商美邦人壽環球策略2.0投資帳戶-A1
投資標的代碼 MFD00022
近30日淨值
2026/12/23
9.72
2026/12/22
10.51
2026/12/19
10.20
其他資訊
"""
        result = parse_nav_text(text)
        self.assertEqual(result["dataDate"], "2026-12-23")
        self.assertEqual(result["nav"], 9.72)
        self.assertEqual(result["navHistory"], [
            {"date": "2026-12-23", "nav": 9.72},
            {"date": "2026-12-22", "nav": 10.51},
            {"date": "2026-12-19", "nav": 10.20},
        ])


if __name__ == "__main__":
    unittest.main()
