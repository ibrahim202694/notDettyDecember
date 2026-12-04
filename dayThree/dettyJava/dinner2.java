public class Fibonacci {

    // Function to print Fibonacci numbers up to 100
    public static void printFibonacci(int limit) {
        int first = 0;
        int second = 1;

        while (first <= limit) {
            System.out.print(first + " ");

            int next = first + second;
            first = second;
            second = next;
        }
    }
    // Main method
    public static void main(String[] args) {

        printFibonacci(100);

    }
}
