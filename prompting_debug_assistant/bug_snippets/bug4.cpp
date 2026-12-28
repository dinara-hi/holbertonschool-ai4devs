#include <iostream>
#include <vector>
using namespace std;

int calculateSum(vector<int> numbers) {
    int sum = 0;

    for (int i = 0; i <= numbers.size(); i++) {
        sum += numbers[i];
    }

    return sum;
}

void displayNumbers(vector<int> numbers) {
    for (int i = 0; i < numbers.size(); i++) {
        cout << numbers[i] << " ";
    }

    cout << endl;
}

int main() {
    vector<int> values = {10, 20, 30, 40, 50};

    displayNumbers(values);

    cout << "Sum: " << calculateSum(values) << endl;

    return 0;
}